type BuntingLayout = {
  flags: {
    x: number;
    y: number;
    angle: number;
  }[];
  linePath: string;
};

const pitch = 46; // px per flag incl. gap
const top = 6; // y of the line ends
const sagRatio = 0.04; // 4% of width
const maxSag = 46;

export function createBuntingLayout(width: number): BuntingLayout {
  const flagCount = Math.max(Math.floor(width / pitch), 1);
  const flags: BuntingLayout['flags'] = [];
  const sag = Math.min(width * sagRatio, maxSag);
  const linePath = `M0 ${top} Q${width / 2} ${top + 2 * sag} ${width} ${top}`;

  for (let i = 0; i <= flagCount - 1; i++) {
    const t = (i + 0.5) / flagCount;

    flags.push({
      angle: Math.atan((4 * sag * (1 - 2 * t)) / width) * (180 / Math.PI),
      x: width * t,
      y: top + 4 * sag * t * (1 - t),
    });
  }

  return {
    flags,
    linePath,
  };
}

export const buntingFlagHeight = 32;
export const buntingViewboxHeight = top + maxSag + buntingFlagHeight + 8;
