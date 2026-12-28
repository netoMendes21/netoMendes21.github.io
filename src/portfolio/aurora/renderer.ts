import { FIELD, FINISH, VERTEX } from "./shaders.ts";

type Rgb = [number, number, number];

export interface AuroraColors {
  background: string;
  color1: string;
  color2: string;
}

const MAX_DPR = 2;
/** Resolução interna das faixas: metade da tela já basta, pois elas são suaves. */
const FIELD_SCALE = 0.5;
const ANGLE = -Math.PI;
const POINTER_REACH = 240;

const parseHex = (hex: string): Rgb => {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
};

const parseColors = ({ background, color1, color2 }: AuroraColors) => {
  const bg = parseHex(background);
  const luminance = 0.2126 * bg[0] + 0.7152 * bg[1] + 0.0722 * bg[2];
  return {
    bg,
    c1: parseHex(color1),
    c2: parseHex(color2),
    paper: Math.min(1, Math.max(0, (luminance - 0.35) / 0.3)),
  };
};

function createProgram(gl: WebGL2RenderingContext, fragment: string) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;

  console.error("Aurora:", gl.getProgramInfoLog(program));
  gl.deleteProgram(program);
  return null;
}

/** Textura intermediária onde as faixas são desenhadas antes do acabamento. */
function createTarget(gl: WebGL2RenderingContext) {
  const framebuffer = gl.createFramebuffer();
  let texture: WebGLTexture | null = null;
  let width = 0;
  let height = 0;
  let float = Boolean(gl.getExtension("EXT_color_buffer_float"));

  const allocate = () => {
    gl.deleteTexture(texture);
    texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      float ? gl.RGBA16F : gl.RGBA8,
      width,
      height,
      0,
      gl.RGBA,
      float ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE,
      null,
    );
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    return gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  };

  return {
    bind(nextWidth: number, nextHeight: number) {
      if (nextWidth !== width || nextHeight !== height) {
        width = nextWidth;
        height = nextHeight;
        if (!allocate() && float) {
          float = false;
          allocate();
        }
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
      gl.viewport(0, 0, width, height);
    },
    texture: () => texture,
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteFramebuffer(framebuffer);
    },
  };
}

/** Inicia a animação no canvas. Devolve `null` quando o navegador não tem WebGL2. */
export function startAurora(canvas: HTMLCanvasElement, initialColors: AuroraColors) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false });
  if (!gl) return null;

  const field = createProgram(gl, FIELD);
  const finish = createProgram(gl, FINISH);
  if (!field || !finish) return null;

  const fieldUniform = (name: string) => gl.getUniformLocation(field, name);
  const finishUniform = (name: string) => gl.getUniformLocation(finish, name);
  const u = {
    res: fieldUniform("uRes"),
    time: fieldUniform("uTime"),
    c1: fieldUniform("uC1"),
    c2: fieldUniform("uC2"),
    size: fieldUniform("uSize"),
    angle: fieldUniform("uAngle"),
    mouse: fieldUniform("uMouse"),
    on: fieldUniform("uOn"),
    reach: fieldUniform("uReach"),
    vel: fieldUniform("uVel"),
    finishField: finishUniform("uField"),
    finishRes: finishUniform("uRes"),
    finishTime: finishUniform("uTime"),
    finishBg: finishUniform("uBg"),
    finishPaper: finishUniform("uPaper"),
  };

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const target = createTarget(gl);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let colors = parseColors(initialColors);
  let width = canvas.clientWidth || 1;
  let height = canvas.clientHeight || 1;
  let dirty = true;
  let clock = 0;
  let last = -1;
  let frame = 0;

  // O canvas ocupa a janela toda, então as coordenadas do ponteiro já são as dele.
  const pointer = { targetX: 0, targetY: 0, inside: false, x: 0, y: 0, vx: 0, vy: 0, on: 0 };

  const updatePointer = (dt: number, still: boolean) => {
    const present = pointer.inside && !still ? 1 : 0;
    if (present && pointer.on < 0.02) {
      pointer.x = pointer.targetX;
      pointer.y = pointer.targetY;
    }
    pointer.on += (present - pointer.on) * (1 - Math.exp(-dt * 5));
    if (dt <= 0) return;

    const follow = 1 - Math.exp(-dt * 16);
    const smooth = 1 - Math.exp(-dt * 8);
    const dx = (pointer.targetX - pointer.x) * follow;
    const dy = (pointer.targetY - pointer.y) * follow;
    pointer.vx += (dx / dt - pointer.vx) * smooth;
    pointer.vy += (dy / dt - pointer.vy) * smooth;
    pointer.x += dx;
    pointer.y += dy;
  };

  const draw = (dt: number) => {
    const still = reducedMotion.matches;
    if (!still) clock = (clock + dt) % 3600;
    updatePointer(dt, still);

    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const pixelWidth = Math.max(1, Math.round(width * dpr));
    const pixelHeight = Math.max(1, Math.round(height * dpr));
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    const fieldWidth = Math.max(1, Math.round(pixelWidth * FIELD_SCALE));
    const fieldHeight = Math.max(1, Math.round(pixelHeight * FIELD_SCALE));
    const speed = Math.hypot(pointer.vx, pointer.vy) / height;
    const speedCap = speed > 3 ? 3 / speed : 1;

    target.bind(fieldWidth, fieldHeight);
    gl.useProgram(field);
    gl.uniform2f(u.res, fieldWidth, fieldHeight);
    gl.uniform1f(u.time, clock);
    gl.uniform3f(u.c1, ...colors.c1);
    gl.uniform3f(u.c2, ...colors.c2);
    gl.uniform1f(u.size, 1);
    gl.uniform1f(u.angle, ANGLE);
    gl.uniform2f(u.mouse, (pointer.x - width / 2) / height, (height / 2 - pointer.y) / height);
    gl.uniform1f(u.on, pointer.on);
    gl.uniform1f(u.reach, POINTER_REACH / height);
    gl.uniform2f(u.vel, (pointer.vx / height) * speedCap, (-pointer.vy / height) * speedCap);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, pixelWidth, pixelHeight);
    gl.useProgram(finish);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, target.texture());
    gl.uniform1i(u.finishField, 0);
    gl.uniform2f(u.finishRes, pixelWidth, pixelHeight);
    gl.uniform1f(u.finishTime, clock);
    gl.uniform3f(u.finishBg, ...colors.bg);
    gl.uniform1f(u.finishPaper, colors.paper);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const render = (now: number) => {
    frame = requestAnimationFrame(render);
    const dt = last < 0 ? 0 : Math.min((now - last) / 1000, 0.05);
    last = now;
    // Com movimento reduzido, só redesenha quando o tamanho ou o tema muda.
    if (reducedMotion.matches && !dirty) return;
    dirty = false;
    draw(dt);
  };

  const readPointer = (event: PointerEvent) => {
    pointer.targetX = event.clientX;
    pointer.targetY = event.clientY;
    pointer.inside = true;
  };
  const releasePointer = (event: PointerEvent) => {
    if (!event.relatedTarget) pointer.inside = false;
  };
  const resetClock = () => {
    last = -1;
  };
  const resizeObserver = new ResizeObserver(() => {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    dirty = true;
  });

  window.addEventListener("pointermove", readPointer, { passive: true });
  window.addEventListener("pointerdown", readPointer, { passive: true });
  document.addEventListener("pointerout", releasePointer);
  document.addEventListener("visibilitychange", resetClock);
  resizeObserver.observe(canvas);
  frame = requestAnimationFrame(render);

  return {
    setColors(next: AuroraColors) {
      colors = parseColors(next);
      dirty = true;
    },
    stop() {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", readPointer);
      window.removeEventListener("pointerdown", readPointer);
      document.removeEventListener("pointerout", releasePointer);
      document.removeEventListener("visibilitychange", resetClock);
      resizeObserver.disconnect();
      target.dispose();
      gl.deleteVertexArray(vao);
      gl.deleteProgram(field);
      gl.deleteProgram(finish);
    },
  };
}
