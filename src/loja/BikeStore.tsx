import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import type { StoreConfig } from "./types.ts";
import { measureStage, BIKE_ASPECT, type StageLayout } from "./engine/layout.ts";
import {
  chromeEntrance,
  clamp,
  in2,
  inOut3,
  lerp,
  linear,
  out3,
  out4,
  wrap,
} from "./engine/math.ts";
import { useBag } from "./hooks/useBag.ts";
import { loadStoreFonts, useStoreHead } from "./hooks/useStoreHead.ts";
import { Configurator, openItemVariants } from "./components/Configurator.tsx";
import { CatalogDetails } from "./components/CatalogDetails.tsx";
import { BagDrawer } from "./components/BagDrawer.tsx";
import { BikeGallery } from "./components/BikeGallery.tsx";
import { Overlay } from "./components/Overlay.tsx";
import { StoreFooter } from "./components/StoreInformation.tsx";
import { IconBag, IconChevron, IconClose, IconInstagram, IconLeft, IconMenu, IconMoon, IconPlus, IconRight, IconSun } from "./components/Icons.tsx";
import "./store.css";

type Phase = "lineup" | "opening" | "open" | "closing";
type Easing = (t: number) => number;

interface Gesture {
  id: number;
  x: number;
  y: number;
  start: number;
  lastX: number;
  lastTime: number;
  velocity: number;
  dragging: boolean;
  fade?: Promise<void>;
}

/** Estado que precisa ser lido dentro de animações e eventos sem re-render. */
function useStateRef<T>(initial: T) {
  const [state, setState] = useState(initial);
  const ref = useRef(initial);
  const set = useCallback((value: T) => {
    ref.current = value;
    setState(value);
  }, []);
  return [state, set, ref] as const;
}

function preloadImage(src: string) {
  const image = new Image();
  image.src = src;
  return image.decode().catch(() => undefined);
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const CATALOG_NAV_BREAKPOINT = 520;

interface BikeStoreProps {
  config: StoreConfig;
  slug: string;
}

export function BikeStore({ config, slug }: BikeStoreProps) {
  const { models, parts, copy, lineName, catalog } = config;
  const storeSlug = slug.toLowerCase();
  const isLmBike = storeSlug === "lmbike";
  const isZeBike = storeSlug === "zebike";
  const hasGallery = isLmBike || isZeBike;
  const themeKey = `${storeSlug}-theme`;
  const navBreakpoint = isZeBike ? 760 : CATALOG_NAV_BREAKPOINT;
  const isCatalog = Boolean(catalog);
  const information = catalog?.information;
  const storeNameSuffix = config.name.startsWith(`${lineName} `) ? config.name.slice(lineName.length + 1) : "";
  const count = models.length;
  const reduced = useReducedMotion() ?? false;
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  const [darkTheme, setDarkTheme] = useState(() => {
    if (!hasGallery) return false;
    try {
      return window.localStorage.getItem(themeKey) === "dark";
    } catch {
      return false;
    }
  });
  const storeBackground = darkTheme ? (isZeBike ? "#101724" : "#18171b") : config.stage.background;
  useStoreHead(config, storeBackground);

  function toggleTheme() {
    const nextDark = !darkTheme;
    setDarkTheme(nextDark);
    try {
      window.localStorage.setItem(themeKey, nextDark ? "dark" : "light");
    } catch {
      // O tema continua alternando quando o armazenamento está indisponível.
    }
  }

  const money = useMemo(
    () =>
      new Intl.NumberFormat(config.locale, {
        style: "currency",
        currency: config.currency,
        maximumFractionDigits: 0,
      }),
    [config.locale, config.currency],
  );

  // ---------------------------------------------------------------- estado
  const [layout, setLayout] = useState<StageLayout>(() =>
    measureStage(window.innerWidth, window.innerHeight),
  );
  const layoutRef = useRef(layout);
  layoutRef.current = layout;

  const initialIndex = catalog ? 0 : Math.min(1, count - 1);
  const [activeIndex, setActiveIndex, activeRef] = useStateRef(initialIndex);
  const [phase, setPhase, phaseRef] = useStateRef<Phase>("lineup");
  const [introDone, setIntroDone, introDoneRef] = useStateRef(isCatalog);
  const [requestedImages, setRequestedImages] = useState<ReadonlySet<number>>(() => new Set());
  const [switching, setSwitching, switchingRef] = useStateRef(false);
  const [dragging, setDragging] = useState(false);
  const [configReady, setConfigReady] = useState(false);
  const [activePart, setActivePart] = useState(0);
  const [selections, setSelections, selectionsRef] = useStateRef<number[]>(parts.map(() => 0));
  const [bagOpen, setBagOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const compactCatalogNav = isCatalog && layout.vw < navBreakpoint;
  const navLinksId = useId();
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const [status, setStatus] = useState("");
  const bag = useBag(slug);

  const dialogOpenRef = useRef(false);
  dialogOpenRef.current = bagOpen || aboutOpen;

  const gestureRef = useRef<Gesture | null>(null);
  const queuedSwitch = useRef<{ delta: number } | { index: number } | null>(null);
  const queuedOpen = useRef(false);
  const transitionRef = useRef(0);
  const lastInput = useRef(performance.now());
  const mouseOnCarousel = useRef(false);
  const stageVisible = useRef(true);
  const [stageInView, setStageInView] = useState(true);
  const stageTouches = useRef(new Set<number>());
  const suppressClickUntil = useRef(0);
  const wheelState = useRef({ lastTime: -Infinity, lastStep: -Infinity, average: 0 });

  // ---------------------------------------------------- valores animados
  const position = useMotionValue(initialIndex);
  const intro = useMotionValue(reduced || isCatalog ? 1 : 0);
  const panelOpacity = useMotionValue(1);
  const openProgress = useMotionValue(0);
  const settle = useMotionValue(1);

  // ------------------------------------------------------------- elementos
  const stageRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const navToggleRef = useRef<HTMLButtonElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const pillCopyRef = useRef<HTMLDivElement>(null);
  const closedAddRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const bagLinkRef = useRef<HTMLAnchorElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const bikeRefs = useRef<(HTMLDivElement | null)[]>([]);

  const run = useCallback(
    (value: MotionValue<number>, to: number, duration: number, ease: Easing) => {
      if (reducedRef.current || !duration) {
        value.jump(to);
        return Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        animate(value, to, { duration, ease, onComplete: resolve, onStop: resolve });
      });
    },
    [],
  );

  // --------------------------------------------------------------- desenho
  /** Posiciona cápsula, bikes e "chrome" a partir dos valores animados. */
  const draw = useCallback(() => {
    const L = layoutRef.current;
    const pill = pillRef.current;
    const pillCopy = pillCopyRef.current;
    const closedAdd = closedAddRef.current;
    const heading = headingRef.current;
    const controls = controlsRef.current;
    const nav = navRef.current;
    if (!pill || !heading || !controls || !nav) return;

    const open = openProgress.get();
    const introValue = intro.get();
    const openEase = in2(open);
    const overshoot = openEase * (1 - settle.get()) * 0.09 * L.panel.w;
    const pillIntro = out4(clamp((introValue - 0.2) / 0.8));
    const lift = (1 - pillIntro) * 40 * L.unit;
    const radius = L.pill.w / 2;
    const radii = L.mobile ? [0, 0, L.panel.r, L.panel.r] : [0, L.panel.r, L.panel.r, 0];
    const panelValue = panelOpacity.get();
    const closedOpacity = panelValue * pillIntro * (1 - clamp(open * 2.2));
    const lineupOpacity = 1 - clamp(open * 3);
    const chromeEase = chromeEntrance(clamp((introValue * 1500 - 650) / 700));

    pill.style.left = `${lerp(L.pill.x, 0, openEase)}px`;
    pill.style.top = `${lerp(L.pill.y + lift, 0, openEase)}px`;
    pill.style.width = `${lerp(L.pill.w, L.panel.w, openEase) + (L.mobile ? 0 : overshoot)}px`;
    pill.style.height = `${lerp(L.pill.h, L.panel.h, openEase) + (L.mobile ? overshoot / 2 : 0)}px`;
    pill.style.borderRadius = radii.map((target) => `${lerp(radius, target, openEase)}px`).join(" ");
    pill.style.opacity = String(panelValue * pillIntro);

    if (pillCopy) {
      pillCopy.style.transform = `translate(${L.pill.x}px, ${L.pill.y + lift}px)`;
      pillCopy.style.opacity = String(closedOpacity);
    }
    if (closedAdd) {
      closedAdd.style.translate = `0 ${lift}px`;
      closedAdd.style.opacity = String(closedOpacity);
      closedAdd.style.visibility = closedOpacity <= 0.001 ? "hidden" : "";
    }

    heading.style.opacity = String(out3(clamp((introValue - 0.45) / 0.55)) * lineupOpacity);
    controls.style.opacity = String(chromeEase * lineupOpacity);
    nav.style.opacity = String(chromeEase);
    controls.style.translate = `0 ${(1 - chromeEase) * 8}px`;
    nav.style.translate = isZeBike ? "none" : controls.style.translate;
    if (glowRef.current) glowRef.current.style.opacity = String(pillIntro * (1 - open * 0.6));

    // Fileira de bikes
    const current = activeRef.current;
    const bikeOpen = inOut3(open);
    const pos = position.get();
    bikeRefs.current.forEach((bike, index) => {
      if (!bike) return;
      const offset = wrap(index - pos + count / 2, count) - count / 2;
      const distance = Math.abs(offset);
      const spread = distance <= 1 ? L.firstStep * distance : L.firstStep + L.nextStep * (distance - 1);
      const blend = Math.min(1, distance);
      const isCurrent = index === current;
      const appear = out4(clamp(introValue * 1.6 - ((offset + count / 2) / count) * 0.6));
      let width = lerp(L.centerWidth, L.sideWidth, blend);
      let center = L.vw / 2 + Math.sign(offset) * spread + (1 - appear) * 90 * L.unit;
      let bottom = lerp(L.centerBottom, L.sideBottom, blend);

      if (isCurrent) {
        width = lerp(width, L.openBike.w, bikeOpen);
        center = lerp(center, L.openBike.x, bikeOpen);
        bottom = lerp(bottom, L.openBike.bottom, bikeOpen);
      }

      const edgeOpacity = 1 - clamp((distance - 2) * 2);
      bike.style.width = `${width}px`;
      bike.style.transform = `translate3d(${center - width / 2}px, ${bottom - width / BIKE_ASPECT}px, 0)`;
      bike.style.zIndex = isCurrent ? "4" : "2";
      bike.style.opacity = String(appear * edgeOpacity * (isCurrent ? 1 : 1 - clamp(open * 2.2)));
      bike.classList.toggle("is-active", isCurrent && distance < 0.5);
    });
  }, [activeRef, count, intro, isZeBike, openProgress, panelOpacity, position, settle]);

  useEffect(() => {
    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        draw();
      });
    };
    const stops = [position, intro, panelOpacity, openProgress, settle].map((value) =>
      value.on("change", schedule),
    );
    return () => {
      stops.forEach((stop) => stop());
      cancelAnimationFrame(frame);
    };
  }, [draw, intro, openProgress, panelOpacity, position, settle]);

  // Redesenha após cada render (troca de layout, de modelo, de fase…).
  useLayoutEffect(() => draw());

  useLayoutEffect(() => {
    const surface = viewportRef.current ?? stageRef.current;
    if (isCatalog && surface) {
      const measure = () => {
        const { clientWidth: width, clientHeight: height } = surface;
        setLayout((current) => current.vw === width && current.vh === height ? current : measureStage(width, height));
        if (width >= navBreakpoint) setNavOpen(false);
      };
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(surface);
      return () => observer.disconnect();
    }
    const onResize = () => setLayout(measureStage(window.innerWidth, window.innerHeight));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isCatalog, isLmBike, navBreakpoint]);

  const closeNavMenu = useCallback(() => {
    setNavOpen(false);
    navToggleRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!navOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setNavOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      closeNavMenu();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closeNavMenu, navOpen]);

  const imageRadius = layout.mobile && layout.vw <= 490 ? 1 : 2;
  const nearbyImages = useMemo(() => new Set(
    Array.from({ length: imageRadius * 2 + 1 }, (_, i) => wrap(activeIndex + i - imageRadius, count)),
  ), [activeIndex, count, imageRadius]);

  useEffect(() => {
    if (isCatalog) setRequestedImages((loaded) => new Set([...loaded, ...nearbyImages]));
  }, [isCatalog, nearbyImages]);

  // ------------------------------------------------------------ navegação
  const updateModel = useCallback(
    (index: number) => {
      setActiveIndex(index);
      setSelections(parts.map(() => 0));
    },
    [parts, setActiveIndex, setSelections],
  );

  const moveTo = useCallback(
    async (target: number, duration: number, ease: Easing) => {
      const index = wrap(Math.round(target), count);
      if (index !== activeRef.current) updateModel(index);
      await run(position, target, duration, ease);
      position.jump(index);
    },
    [activeRef, count, position, run, updateModel],
  );

  const actions = useRef({
    switchBike: async (_delta: number) => {},
    selectBike: (_index: number) => {},
    openConfiguration: async () => {},
    closeConfiguration: async () => {},
    finishSwitch: () => {},
  });

  actions.current.finishSwitch = () => {
    setSwitching(false);
    lastInput.current = performance.now();
    if (queuedOpen.current) {
      queuedOpen.current = false;
      queuedSwitch.current = null;
      actions.current.openConfiguration();
    } else if (queuedSwitch.current) {
      const next = queuedSwitch.current;
      queuedSwitch.current = null;
      if ("index" in next) actions.current.selectBike(next.index);
      else actions.current.switchBike(next.delta);
    }
  };

  actions.current.selectBike = (index: number) => {
    if (isCatalog) lastInput.current = performance.now();
    if (switchingRef.current || gestureRef.current?.dragging) {
      queuedSwitch.current = { index };
      return;
    }
    const half = Math.floor(count / 2);
    actions.current.switchBike(wrap(index - activeRef.current + half, count) - half);
  };

  actions.current.switchBike = async (delta: number) => {
    if (!delta || !introDoneRef.current || phaseRef.current !== "lineup" || dialogOpenRef.current) return;
    if (switchingRef.current || gestureRef.current?.dragging) {
      queuedSwitch.current = { delta };
      return;
    }
    gestureRef.current = null;
    setSwitching(true);
    await run(panelOpacity, 0, 0.3, linear);
    await moveTo(activeRef.current + delta, Math.min(1.4, 0.75 + 0.25 * Math.abs(delta)), inOut3);
    await run(panelOpacity, 1, 0.3, linear);
    actions.current.finishSwitch();
  };

  actions.current.openConfiguration = async () => {
    if (phaseRef.current !== "lineup" || !introDoneRef.current || gestureRef.current?.dragging) return;
    if (switchingRef.current) {
      queuedOpen.current = true;
      return;
    }
    const id = ++transitionRef.current;
    settle.jump(reducedRef.current ? 1 : 0);
    setConfigReady(false);
    setPhase("opening");
    await run(openProgress, 1, 0.6, linear);
    if (transitionRef.current !== id) return;
    await run(settle, 1, 0.7, out3);
    if (transitionRef.current !== id) return;
    setPhase("open");
  };

  actions.current.closeConfiguration = async () => {
    if (phaseRef.current === "lineup" || phaseRef.current === "closing") return;
    const id = ++transitionRef.current;
    settle.jump(1);
    setPhase("closing");
    await run(openProgress, 0, 0.85, out3);
    if (transitionRef.current !== id) return;
    setPhase("lineup");
    lastInput.current = performance.now();
    requestAnimationFrame(() => pillRef.current?.focus({ preventScroll: true }));
  };

  const panelReady = phase === "open" || (phase === "opening" && configReady);

  // Libera o painel enquanto a abertura longa ainda está em andamento.
  useEffect(() => {
    if (phase !== "opening" || reduced) return;
    const timer = setTimeout(() => setConfigReady(true), 380);
    return () => clearTimeout(timer);
  }, [phase, reduced]);

  useEffect(() => {
    if (panelReady) backRef.current?.focus({ preventScroll: true });
  }, [panelReady]);

  // --------------------------------------------------------------- sacola
  const bounceBag = () => {
    if (reducedRef.current) return;
    bagLinkRef.current?.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(.8, 1.15)" },
        { transform: "scale(1.15, .9)" },
        { transform: "scale(1)" },
      ],
      { duration: 420, easing: "cubic-bezier(.3, .7, .4, 1)" },
    );
  };

  const addToBag = async () => {
    const index = activeRef.current;
    const model = models[index];
    const choices = parts.map((part, i) => part.choices[selectionsRef.current[i]]?.name ?? "");
    const record = () => {
      bag.add(model.id, choices);
      const text = copy.added.replace("{model}", `${lineName} ${model.name}`);
      setStatus(text);
      setToast({ id: Date.now(), text });
      bounceBag();
    };

    const source = bikeRefs.current[index];
    const target = bagLinkRef.current;
    const stage = stageRef.current;
    if (reducedRef.current || !source || !target || !stage) {
      record();
      return;
    }

    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const flight = document.createElement("div");
    flight.className = "bike flying-bike";
    flight.innerHTML = `<img src="${model.image}" alt="" />`;
    flight.style.width = `${from.width}px`;
    flight.style.transform = `translate3d(${from.x}px, ${from.y}px, 0)`;
    stage.append(flight);

    const unit = layoutRef.current.unit;
    await new Promise<void>((resolve) => {
      animate(0, 1, {
        duration: 0.85,
        ease: inOut3,
        onUpdate: (progress) => {
          const x = lerp(from.x, to.x + (to.width - from.width) / 2, progress);
          const y =
            lerp(from.y, to.y + (to.height - from.height) / 2, progress) -
            Math.sin(Math.PI * progress) * 120 * unit;
          flight.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${lerp(1, 0.06, in2(progress))}) rotate(${-12 * progress}deg)`;
          flight.style.opacity = String(1 - clamp((progress - 0.85) / 0.15));
        },
        onComplete: resolve,
        onStop: resolve,
      });
    });
    flight.remove();
    record();
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  // ---------------------------------------------------- entrada da página
  useEffect(() => {
    let cancelled = false;
    const fonts = loadStoreFonts(config);
    if (isCatalog) return fonts.cleanup;
    const images = Promise.all(models.map(({ image }) => preloadImage(image)));

    (async () => {
      const ready = await Promise.race([
        Promise.allSettled([images, fonts.ready]).then(() => true),
        wait(4000).then(() => false),
      ]);
      if (cancelled) return;
      if (ready && !reducedRef.current) await run(intro, 1, 1.5, linear);
      if (cancelled) return;
      intro.jump(1);
      setIntroDone(true);
      lastInput.current = performance.now();
    })();

    return () => {
      cancelled = true;
      fonts.cleanup();
    };
  }, [config, intro, isCatalog, models, run, setIntroDone]);

  // ---------------------------------------- roda do mouse, arraste, teclado
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (event: WheelEvent) => {
      lastInput.current = performance.now();
      if (event.ctrlKey || phaseRef.current !== "lineup" || !introDoneRef.current || dialogOpenRef.current) return;
      if (isCatalog && Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const magnitude = Math.abs(delta) * [1, 16, layoutRef.current.vh][event.deltaMode];
      const now = lastInput.current;
      const state = wheelState.current;
      const quiet = now - state.lastTime > 220;
      const canRearm = !switchingRef.current || (now - state.lastStep >= 350 && !queuedSwitch.current);
      const fresh = magnitude >= 60 || magnitude > 1.6 * state.average + 3;
      state.average = quiet ? magnitude : 0.6 * state.average + 0.4 * magnitude;
      state.lastTime = now;
      if (magnitude > 2 && (quiet || (canRearm && fresh))) {
        state.lastStep = now;
        actions.current.switchBike(Math.sign(delta));
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      lastInput.current = performance.now();
      if (event.pointerType === "touch") stageTouches.current.add(event.pointerId);
      if (
        !event.isPrimary ||
        event.button !== 0 ||
        phaseRef.current !== "lineup" ||
        switchingRef.current ||
        !introDoneRef.current ||
        (event.target as Element).closest("a, button:not(.bike-hit)")
      )
        return;
      gestureRef.current = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        start: activeRef.current,
        lastX: event.clientX,
        lastTime: lastInput.current,
        velocity: 0,
        dragging: false,
      };
    };

    const onPointerMove = (event: PointerEvent) => {
      const gesture = gestureRef.current;
      if (gesture?.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x;
      if (!gesture.dragging) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(event.clientY - gesture.y)) return;
        gesture.dragging = true;
        setDragging(true);
        stage.setPointerCapture(event.pointerId);
        gesture.fade = run(panelOpacity, 0, 0.2, linear);
      }
      const now = performance.now();
      gesture.velocity = (event.clientX - gesture.lastX) / Math.max(1, now - gesture.lastTime);
      gesture.lastX = event.clientX;
      gesture.lastTime = now;
      position.set(gesture.start - dx / layoutRef.current.firstStep);
    };

    const endGesture = async (event: PointerEvent) => {
      if (stageTouches.current.delete(event.pointerId)) lastInput.current = performance.now();
      const drag = gestureRef.current;
      if (drag?.id !== event.pointerId) return;
      gestureRef.current = null;
      if (!drag.dragging) return;
      setDragging(false);
      const now = performance.now();
      suppressClickUntil.current = now + 350;
      const velocity = now - drag.lastTime > 80 ? 0 : drag.velocity;
      const projected = Math.round(position.get() - (velocity * 150) / layoutRef.current.firstStep);
      const target =
        event.type === "pointercancel" ? drag.start : clamp(projected, drag.start - 1, drag.start + 1);
      setSwitching(true);
      await Promise.all([drag.fade, moveTo(target, 0.65, out3)]);
      await run(panelOpacity, 1, 0.3, linear);
      actions.current.finishSwitch();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      lastInput.current = performance.now();
      if (dialogOpenRef.current || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "Escape" && phaseRef.current !== "lineup") {
        event.preventDefault();
        actions.current.closeConfiguration();
      } else if (phaseRef.current === "lineup" && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        if ((event.target as Element).closest?.('[role="tablist"]')) return;
        event.preventDefault();
        actions.current.switchBike(event.key === "ArrowLeft" ? -1 : 1);
      }
    };

    const onVisibility = () => {
      lastInput.current = performance.now();
    };
    const setCarouselHover = (hovered: boolean) => {
      if (mouseOnCarousel.current && !hovered) lastInput.current = performance.now();
      mouseOnCarousel.current = hovered;
    };
    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = event.target as Element;
      setCarouselHover(Boolean(target.closest(".bike-hit, .pill, .add-closed, .lineup-controls")));
    };
    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (isCatalog) setCarouselHover(false);
      else lastInput.current = performance.now();
    };
    const observer = isCatalog ? new IntersectionObserver(([entry]) => {
      stageVisible.current = entry.intersectionRatio >= 0.5;
      if (isZeBike) setStageInView(stageVisible.current);
      if (stageVisible.current) lastInput.current = performance.now();
    }, { threshold: 0.5 }) : null;
    observer?.observe(stage);

    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    if (isCatalog) stage.addEventListener("pointerover", onPointerOver);
    stage.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerup", endGesture);
    window.addEventListener("pointercancel", endGesture);
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer?.disconnect();
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerover", onPointerOver);
      stage.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerup", endGesture);
      window.removeEventListener("pointercancel", endGesture);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [activeRef, introDoneRef, isCatalog, isZeBike, moveTo, panelOpacity, phaseRef, position, run, setSwitching, switchingRef]);

  // ---------------------------------------------------- troca automática
  useEffect(() => {
    const autoplay = config.autoplay ?? { enabled: true, idleMs: 1600 };
    const params = new URLSearchParams(window.location.search);
    if (!autoplay.enabled || params.has("noauto") || reduced) return;
    const timer = setInterval(() => {
      if (
        introDoneRef.current &&
        phaseRef.current === "lineup" &&
        !switchingRef.current &&
        !gestureRef.current &&
        !document.hidden &&
        !dialogOpenRef.current &&
        (!isCatalog || (!mouseOnCarousel.current && !stageTouches.current.size && stageVisible.current)) &&
        performance.now() - lastInput.current >= autoplay.idleMs
      ) {
        actions.current.switchBike(1);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [config.autoplay, introDoneRef, isCatalog, phaseRef, reduced, switchingRef]);

  // ---------------------------------------------------------- render
  const model = models[activeIndex];
  const catalogModel = "brand" in model ? model : undefined;
  const titlePrefix = catalogModel?.brand ?? lineName;
  const label = `${titlePrefix} ${model.name}`;
  const mark = lineName.charAt(0).toUpperCase();
  const price = "price" in model ? money.format(model.price) : "Sob consulta";
  const opened = phase !== "lineup";
  const locked = phase !== "lineup" || switching || dragging || !introDone;
  const openState = phase === "closing" ? "leaving" : "shown";
  const openVariants = (index: number) => openItemVariants("y", 16 * layout.unit, index, reduced);

  const stageStyle = {
    "--u": `${layout.unit}px`,
    "--frame-x": `${layout.frameX}px`,
    "--frame-y": `${layout.frameY}px`,
    "--lineup-image-top": isLmBike ? `${layout.centerBottom - layout.centerWidth / BIKE_ASPECT}px` : undefined,
    "--lineup-image-bottom": isZeBike ? `${layout.centerBottom}px` : undefined,
    "--lineup-content-bottom": isLmBike
      ? `${Math.max(layout.centerBottom, layout.pill.y + layout.pillCopy.addY + layout.pillCopy.addSize)}px`
      : undefined,
    "--stage": storeBackground,
    "--ink": darkTheme ? (isZeBike ? "#edf2fb" : "#f7f2ea") : config.stage.ink,
    "--cobalt": model.palette.surface,
    "--cobalt-hi": model.palette.surfaceHi,
    "--plus": model.palette.button,
    "--tint": model.palette.tint,
    "--on": model.palette.onSurface,
    "--accent": model.palette.accent,
    "--font-sans": `"${config.fonts.sans}", "Inter Tight", Arial, sans-serif`,
    "--font-serif": `"${config.fonts.serif}", Georgia, serif`,
    "--font-display": config.fonts.display ? `"${config.fonts.display}", var(--font-sans)` : undefined,
  } as CSSProperties;

  const closeBag = useCallback(() => setBagOpen(false), []);
  const closeAbout = useCallback(() => setAboutOpen(false), []);
  const LineupHeading = isCatalog ? "h2" : "h1";
  const previousModel = (
    <motion.button
      className="arrow"
      type="button"
      aria-label="Modelo anterior"
      onClick={() => actions.current.switchBike(-1)}
      whileHover={reduced ? undefined : { scale: 1.08 }}
      whileTap={reduced ? undefined : { scale: 0.92 }}
    >
      {isZeBike ? <IconChevron direction="left" /> : <IconLeft />}
    </motion.button>
  );
  const nextModel = (
    <motion.button
      className="arrow"
      type="button"
      aria-label="Próximo modelo"
      onClick={() => actions.current.switchBike(1)}
      whileHover={reduced ? undefined : { scale: 1.08 }}
      whileTap={reduced ? undefined : { scale: 0.92 }}
    >
      {isZeBike ? <IconChevron direction="right" /> : <IconRight />}
    </motion.button>
  );

  return (
    <div className="loja" data-store={storeSlug} data-theme={hasGallery ? (darkTheme ? "dark" : "light") : undefined} style={stageStyle}>
      <main>
      <section
        className="stage"
        id="bikes"
        ref={stageRef}
        aria-label={`${config.name}: ${config.tagline}`}
        data-store={storeSlug}
        data-mobile={layout.mobile}
        data-catalog={isCatalog}
        data-dragging={dragging}
        inert={bagOpen || aboutOpen}
      >
        {isLmBike && <div className="lmbike-viewport-measure" ref={viewportRef} aria-hidden="true" />}
        <div className="stage-glow" ref={glowRef} aria-hidden="true">
          <AnimatePresence initial={false}>
            <motion.span
              key={model.id}
              className="stage-glow-layer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 1.1, ease: "easeInOut" }}
            />
          </AnimatePresence>
        </div>

        <nav
          className={`site-nav${opened ? " inv" : ""}`}
          ref={navRef}
          aria-label="Navegação da loja"
          data-menu-collapsed={compactCatalogNav || undefined}
          inert={!introDone}
        >
          <a
            className="logo"
            href="#bikes"
            aria-label={isCatalog ? config.name : undefined}
            onClick={(event) => {
              event.preventDefault();
              if (navOpen) closeNavMenu();
              queuedOpen.current = false;
              actions.current.closeConfiguration();
            }}
          >
            {config.logo ? (
              <img
                className={isCatalog ? "catalog-emblem" : undefined}
                src={config.logo}
                alt={isCatalog ? "" : config.name}
                data-ready={isCatalog ? introDone : undefined}
              />
            ) : config.name}
            {config.alternateLogo && (
              <img className="catalog-emblem catalog-emblem-alternate" src={config.alternateLogo} alt="" />
            )}
          </a>
          {isCatalog && (
            <h1 className="catalog-store-name">
              {storeNameSuffix ? (
                <>{lineName} <em className="model-word">{storeNameSuffix}</em></>
              ) : config.name}
            </h1>
          )}
          {compactCatalogNav && (
            <button
              className="catalog-nav-toggle"
              type="button"
              ref={navToggleRef}
              aria-controls={navLinksId}
              aria-expanded={navOpen}
              aria-label={navOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setNavOpen(!navOpen)}
            >
              {navOpen ? <IconClose /> : <IconMenu />}
            </button>
          )}
          <div
            id={navLinksId}
            className="nav-links"
            hidden={compactCatalogNav && !navOpen}
            onClick={(event) => {
              if (navOpen && event.target instanceof Element && event.target.closest("a")) closeNavMenu();
            }}
          >
            <a
              href="#bikes"
              onClick={(event) => {
                event.preventDefault();
                queuedOpen.current = false;
                actions.current.closeConfiguration();
              }}
            >
              {copy.navBikes}
            </a>
            {isZeBike && (
              <a href="#galeria" className="catalog-nav-offers" onClick={() => {
                queuedOpen.current = false;
                actions.current.closeConfiguration();
              }}>
                Ofertas
              </a>
            )}
            <a
              href="#configuration"
              className="nav-extra"
              onClick={(event) => {
                event.preventDefault();
                actions.current.openConfiguration();
              }}
            >
              {copy.navParts}
            </a>
            <a
              href="#sobre"
              className="nav-extra"
              aria-haspopup="dialog"
              onClick={(event) => {
                event.preventDefault();
                setAboutOpen(true);
              }}
            >
              {copy.navAbout}
            </a>
            {catalog ? (
              <a
                href={catalog.url}
                className="catalog-nav-instagram"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram da ${config.name}`}
              >
                <IconInstagram />
                Instagram
              </a>
            ) : (
              <a
                href="#sacola"
                className="bag-link"
                ref={bagLinkRef}
                aria-haspopup="dialog"
                onClick={(event) => {
                  event.preventDefault();
                  setBagOpen(true);
                }}
              >
                <IconBag />
                {copy.bag}
                <span className="bag-count">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={bag.items.length}
                      initial={{ y: "-100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "100%", opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.3 }}
                    >
                      {bag.items.length}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </a>
            )}
          </div>
          {hasGallery && (
            <button
              className="store-theme-toggle"
              type="button"
              aria-label="Modo escuro"
              aria-pressed={darkTheme}
              title={darkTheme ? "Ativar modo claro" : "Ativar modo escuro"}
              onClick={toggleTheme}
            >
              {darkTheme ? <IconSun /> : <IconMoon />}
            </button>
          )}
        </nav>

        <LineupHeading className="lineup-title" ref={headingRef} aria-live="polite" aria-atomic="true">
          {!catalog && `${lineName} `}
          <span className="model-word-slot">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={model.id}
                className="model-word"
                style={isLmBike ? {
                  "--catalog-model-accent": model.palette.accent,
                  "--catalog-model-highlight": model.palette.surface,
                } as CSSProperties : undefined}
                initial={{ y: "105%" }}
                animate={{ y: "0%", transition: { duration: reduced ? 0 : 0.52, ease: out3 } }}
                exit={{
                  y: "-105%",
                  opacity: [1, 1, 0],
                  transition: { duration: reduced ? 0 : 0.26, ease: "linear", times: [0, 0.8, 1] },
                }}
              >
                {catalog && <span className="catalog-title-brand">{titlePrefix} </span>}
                <em>{catalog ? model.name : model.name.toLowerCase()}</em>
              </motion.span>
            </AnimatePresence>
          </span>
        </LineupHeading>

        <div
          className={`pill${locked ? " is-locked" : ""}`}
          ref={pillRef}
          role="button"
          tabIndex={opened ? -1 : 0}
          aria-label={catalog ? `Ver ficha técnica de ${label}` : `Configurar ${label}`}
          aria-expanded={opened}
          aria-controls="configuration"
          aria-describedby={isZeBike ? undefined : "lineup-price"}
          onClick={(event) => {
            if (!event.detail || performance.now() >= suppressClickUntil.current) {
              actions.current.openConfiguration();
            }
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            if (!event.repeat) actions.current.openConfiguration();
          }}
        />
        {!isZeBike && (
          <div className="pill-copy" ref={pillCopyRef} aria-hidden="true">
            <p
              className="model-label"
              style={{ left: 0, width: layout.pill.w, top: layout.pillCopy.labelY }}
            >
              {label}
            </p>
            <span className="watermark" style={{ left: layout.pillCopy.markX, top: layout.pillCopy.markY }}>
              {mark}
            </span>
            <p className="price" id="lineup-price" style={{ left: layout.pillCopy.priceX, top: layout.pillCopy.priceY }}>
              <span className="price-label">{copy.price}</span>
              <span className="price-value">{price}</span>
            </p>
          </div>
        )}

        <div className="bike-row" aria-hidden={isCatalog ? undefined : true}>
          {models.map((item, index) => (
            <div
              key={item.id}
              className="bike"
              ref={(element) => {
                bikeRefs.current[index] = element;
              }}
            >
              <div className="bike-float">
                {(!isCatalog || nearbyImages.has(index) || requestedImages.has(index)) && (
                  <img
                    src={item.image}
                    alt=""
                    draggable={false}
                    decoding={isCatalog ? "async" : undefined}
                    fetchPriority={isCatalog ? index === activeIndex ? "high" : "low" : undefined}
                  />
                )}
              </div>
              {isCatalog && !opened && nearbyImages.has(index) && (
                <button
                  className="bike-hit"
                  type="button"
                  tabIndex={-1}
                  aria-label={index === activeIndex
                    ? `${isZeBike ? copy.navParts : "Abrir ficha"} de ${label}`
                    : `Selecionar ${"brand" in item ? item.brand : lineName} ${item.name}`}
                  onClick={(event) => {
                    if (event.detail && performance.now() < suppressClickUntil.current) return;
                    if (index === activeRef.current) actions.current.openConfiguration();
                    else actions.current.selectBike(index);
                  }}
                >
                  {isZeBike && index === activeIndex && (
                    <span className="bike-specs-label">{copy.navParts}</span>
                  )}
                </button>
              )}
            </div>
          ))}
        </div>

        {!isZeBike && (
          <motion.button
            className="add add-closed"
            ref={closedAddRef}
            type="button"
            aria-label={catalog ? `Ver detalhes de ${label}` : `Adicionar ${label} à sacola`}
            inert={locked}
            onClick={catalog ? () => actions.current.openConfiguration() : addToBag}
            style={{
              left: layout.pill.x + layout.pillCopy.addX,
              top: layout.pill.y + layout.pillCopy.addY,
              width: layout.pillCopy.addSize,
              height: layout.pillCopy.addSize,
            }}
            whileHover={reduced ? undefined : { scale: 1.1 }}
            whileTap={reduced ? undefined : { scale: 0.92 }}
          >
            {catalog ? <IconRight /> : <IconPlus />}
          </motion.button>
        )}

        <div className="lineup-controls" ref={controlsRef} aria-label="Navegação entre modelos" inert={phase !== "lineup" || !introDone}>
          {catalog && !isLmBike && !isZeBike && (
            <button className="lineup-details" type="button" aria-controls="configuration" onClick={() => actions.current.openConfiguration()}>
              Ver ficha técnica
              <IconRight />
            </button>
          )}
          {(isLmBike || isZeBike) && previousModel}
          {!isLmBike && !isZeBike && (
            <div className="counter">
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <span className="counter-total"> / {String(count).padStart(2, "0")}</span>
            </div>
          )}
          <div className="dots" role="group" aria-label="Escolher modelo">
            {models.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="dot"
                aria-label={`${"brand" in item ? item.brand : lineName} ${item.name}`}
                aria-current={index === activeIndex}
                onClick={() => actions.current.selectBike(index)}
              >
                {index === activeIndex && (
                  <motion.span
                    className="dot-active"
                    layoutId="dot-active"
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            ))}
          </div>
          {isLmBike || isZeBike ? nextModel : <div className="arrows">{previousModel}{nextModel}</div>}
        </div>

        {opened && (
          <motion.div className="open-layer" initial="hidden" animate={openState}>
            <div className="open-copy">
              <motion.p className="model-label" variants={openVariants(0)}>
                {label}
              </motion.p>
              <motion.span className="watermark" aria-hidden="true" variants={openVariants(1)}>
                {mark}
              </motion.span>
              {!isZeBike && (
                <motion.p className="price" variants={openVariants(4)}>
                  <span className="price-label">{copy.price}</span>
                  <span className="price-value">{price}</span>
                </motion.p>
              )}
              {!catalog && <motion.button
                className="add"
                type="button"
                aria-label={`Adicionar ${label} à sacola`}
                inert={phase !== "open"}
                onClick={addToBag}
                variants={openVariants(5)}
                whileHover={reduced ? undefined : { scale: 1.08 }}
                whileTap={reduced ? undefined : { scale: 0.92 }}
              >
                <IconPlus />
              </motion.button>}
            </div>

            {catalog && catalogModel ? <CatalogDetails
              model={catalogModel}
              contact={catalog}
              money={money}
              contactIcon={isCatalog ? <IconInstagram /> : undefined}
              backLabel={copy.back}
              backRef={backRef}
              onBack={() => actions.current.closeConfiguration()}
              unit={layout.unit}
              reduced={reduced}
              inert={!panelReady}
            /> : <Configurator
              config={config}
              unit={layout.unit}
              reduced={reduced}
              activePart={activePart}
              selections={selections}
              firstIndex={2}
              inert={!panelReady}
              backRef={backRef}
              onBack={() => actions.current.closeConfiguration()}
              onChoosePart={setActivePart}
              onSelect={(part, choice) => {
                const next = [...selectionsRef.current];
                next[part] = choice;
                setSelections(next);
              }}
            />}
          </motion.div>
        )}

        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              className="toast"
              aria-hidden="true"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: reduced ? 0 : 0.3 }}
            >
              <IconBag />
              {toast.text}
            </motion.div>
          )}
        </AnimatePresence>

        <span className="sr-only" role="status">
          {status}
        </span>
      </section>
      {catalog?.banner && (
        <div className="store-catalog-banner">
          <img src={catalog.banner} alt="" width={1800} height={600} loading="lazy" decoding="async" />
        </div>
      )}
      {hasGallery && config.catalog && (
        <BikeGallery models={config.models} contact={config.catalog} money={money} reduced={reduced} />
      )}
      </main>
      {information && (
        <StoreFooter
          information={information}
          hideUnconfirmedHours={isLmBike}
          priceModel={isLmBike || (isZeBike && stageInView) ? catalogModel : undefined}
          promotionMoney={catalog?.promotion ? money : undefined}
        />
      )}

      {!config.catalog && <Overlay open={bagOpen} onClose={closeBag} labelledBy="bag-title" variant="drawer" reduced={reduced}>
        <BagDrawer
          config={config}
          items={bag.items}
          money={money}
          reduced={reduced}
          onRemove={bag.remove}
          onClose={closeBag}
        />
      </Overlay>}

      <Overlay open={aboutOpen} onClose={closeAbout} labelledBy="about-title" variant="dialog" reduced={reduced}>
        <button className="round-button dialog-close" type="button" aria-label="Fechar" onClick={closeAbout}>
          <IconClose />
        </button>
        <h2 id="about-title">{copy.aboutTitle}</h2>
        <p>{copy.aboutText}</p>
      </Overlay>
    </div>
  );
}
