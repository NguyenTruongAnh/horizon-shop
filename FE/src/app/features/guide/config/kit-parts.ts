interface KitPart {
  path: string;
  fill: string;
  /** Moves the part from its place in the robot to its place on the runner. */
  offset: { x: number; y: number };
  /** Joins the part to the runner. */
  gatePath: string;
}

const WHITE = 'var(--color-surface)';
const BLUE = 'var(--color-focus-on-dark)';
const GRAY = 'var(--color-border)';
const RED = 'var(--color-cut)';
const YELLOW = 'var(--color-preorder)';

const RUNNER_TOP = -4;
const RUNNER_BARS = [30, 63];

export const RUNNER_PATH = `M-14-4H74q4 0 4 4V99q0 4-4 4H-14q-4 0-4-4V0q0-4 4-4zM-18 ${RUNNER_BARS[0]}H78M-18 ${RUNNER_BARS[1]}H78`;

/** The parts of the robot, 60 x 100, in the order they are built: feet first, head last. */
export const KIT_PARTS: readonly KitPart[] = [
  toPart('M11 92h17v8H11z', BLUE, [19.5, 96], [62, 46]),
  toPart('M32 92h17v8H32z', BLUE, [40.5, 96], [42, 78]),
  toPart('M15 59h12v32H15z', WHITE, [21, 75], [-8, 82]),
  toPart('M33 59h12v32H33z', WHITE, [39, 75], [12, 82]),
  toPart('M18 45h24l4 12H14z', GRAY, [30, 51], [30, 46]),
  toPart('M16 22h28l-3 22H19z', BLUE, [30, 33], [26, 14]),
  toPart('M6 36h8v22H6z', WHITE, [10, 47], [-9, 46]),
  toPart('M46 36h8v22h-8z', WHITE, [50, 47], [8, 46]),
  toPart('M5 20h10v14H5z', RED, [10, 27], [53, 12]),
  toPart('M45 20h10v14H45z', RED, [50, 27], [70, 12]),
  toPart('M30 9 19 0l11 5L41 0zM25 10h10v10H25z', YELLOW, [30, 10], [-5, 14]),
];

function toPart(
  path: string,
  fill: string,
  [centerX, centerY]: readonly [number, number],
  [runnerX, runnerY]: readonly [number, number],
): KitPart {
  const barAbove = RUNNER_BARS.filter((bar) => bar < runnerY).at(-1) ?? RUNNER_TOP;
  return {
    path,
    fill,
    offset: { x: runnerX - centerX, y: runnerY - centerY },
    gatePath: `M${runnerX} ${barAbove}V${runnerY}`,
  };
}
