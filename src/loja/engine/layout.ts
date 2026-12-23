/**
 * Geometria do palco. Tudo é desenhado num "quadro" de 1440×956 (desktop)
 * ou 390×844 (celular) e escalado pela unidade `unit`, como um pôster.
 */
export interface StageLayout {
  vw: number;
  vh: number;
  mobile: boolean;
  unit: number;
  frameX: number;
  frameY: number;
  centerWidth: number;
  sideWidth: number;
  centerBottom: number;
  sideBottom: number;
  firstStep: number;
  nextStep: number;
  pill: { x: number; y: number; w: number; h: number };
  panel: { w: number; h: number; r: number };
  openBike: { w: number; x: number; bottom: number };
  pillCopy: {
    labelY: number;
    markX: number;
    markY: number;
    priceX: number;
    priceY: number;
    addX: number;
    addY: number;
    addSize: number;
  };
}

/** Proporção padrão das imagens de bike (largura / altura). */
export const BIKE_ASPECT = 986 / 666;

/**
 * `emphasis` amplia a bike central da vitrine (1 = tamanho padrão).
 * `desktopGap` é o espaço entre as bikes no computador, em unidades do quadro.
 */
export function measureStage(vw: number, vh: number, emphasis = 1, desktopGap = 34): StageLayout {
  const mobile = vw < 820 || vw / vh < 0.9;
  const unit = mobile ? Math.min(vw / 390, vh / 844) : Math.min(vw / 1440, vh / 956);
  const frameX = (vw - (mobile ? 390 : 1440) * unit) / 2;
  const frameY = mobile ? 0 : (vh - 956 * unit) / 2;
  const Y = (y: number) => frameY + y * unit;

  const centerWidth = (mobile ? 300 * Math.min(emphasis, 1.12) : 394 * emphasis) * unit;
  const sideWidth = (mobile ? 200 : 300) * unit;
  const gap = (mobile ? 14 : desktopGap) * unit;
  const pillWidth = (mobile ? 156 : 253) * unit;
  const openWidth = mobile ? vw : frameX + 602 * unit;
  const openBikeWidth = mobile ? Math.min(330 * unit, vw * 0.84) : 640 * unit;

  const [labelY, markX, markY, priceX, priceY, addX, addY, addSize] = mobile
    ? [28, 56, 58, 20, 310, 120, 332, 36]
    : [45, 79, 95, 50, 514, 180, 538, 45];

  return {
    vw,
    vh,
    mobile,
    unit,
    frameX,
    frameY,
    centerWidth,
    sideWidth,
    centerBottom: Y(mobile ? 392 : 575),
    sideBottom: Y(mobile ? 372 : 556),
    firstStep: (centerWidth + sideWidth) / 2 + gap,
    nextStep: sideWidth + gap,
    pill: {
      x: (vw - pillWidth) / 2,
      y: Y(mobile ? 128 : 110),
      w: pillWidth,
      h: (mobile ? 384 : 629) * unit,
    },
    panel: { w: openWidth, h: mobile ? Y(392) : vh, r: (mobile ? 40 : 80) * unit },
    openBike: {
      w: openBikeWidth,
      x: mobile ? vw / 2 : frameX + 87 * unit + openBikeWidth / 2,
      bottom: Y(mobile ? 372 : 718),
    },
    pillCopy: {
      labelY: labelY * unit,
      markX: markX * unit,
      markY: markY * unit,
      priceX: priceX * unit,
      priceY: priceY * unit,
      addX: (addX - addSize / 2) * unit,
      addY: (addY - addSize / 2) * unit,
      addSize: addSize * unit,
    },
  };
}
