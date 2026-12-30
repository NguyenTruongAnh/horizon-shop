export interface Limb {
  id: 'leftLeg' | 'rightLeg' | 'leftArm' | 'rightArm';
  /** Shoulder or hip. */
  x: number;
  y: number;
  /** Elbow or knee, straight below. */
  middleY: number;
  endY: number;
  /** Hand or foot. */
  endPath: string;
  isSword?: boolean;
}

/** Angles in degrees: the whole limb, then the part below the elbow or knee. */
export type LimbAngles = readonly [number, number];

interface Pose extends Record<Limb['id'], LimbAngles> {
  labelKey: string;
  body: number;
}

export const LEGS: readonly Limb[] = [
  { id: 'leftLeg', x: 88, y: 126, middleY: 160, endY: 192, endPath: 'M78 192h20v12H70z' },
  { id: 'rightLeg', x: 112, y: 126, middleY: 160, endY: 192, endPath: 'M102 192h20l8 12h-28z' },
];

export const ARMS: readonly Limb[] = [
  { id: 'leftArm', x: 70, y: 70, middleY: 98, endY: 124, endPath: 'M62 118h16v16H62z' },
  {
    id: 'rightArm',
    x: 130,
    y: 70,
    middleY: 98,
    endY: 124,
    endPath: 'M122 118h16v16h-16z',
    isSword: true,
  },
];

export const POSES: readonly Pose[] = [
  {
    labelKey: 'guide.demo.pose.start',
    body: 0,
    leftLeg: [6, 0],
    rightLeg: [-6, 0],
    leftArm: [14, -8],
    rightArm: [-14, -30],
  },
  {
    labelKey: 'guide.demo.pose.swing',
    body: -6,
    leftLeg: [34, -12],
    rightLeg: [-38, 30],
    leftArm: [70, -100],
    rightArm: [-150, -10],
  },
  {
    labelKey: 'guide.demo.pose.charge',
    body: 8,
    leftLeg: [-30, 62],
    rightLeg: [-22, 0],
    leftArm: [120, 30],
    rightArm: [-80, -20],
  },
  {
    labelKey: 'guide.demo.pose.cheer',
    body: 0,
    leftLeg: [24, 0],
    rightLeg: [-24, 0],
    leftArm: [48, -110],
    rightArm: [-165, 0],
  },
  {
    labelKey: 'guide.demo.pose.guard',
    body: 4,
    leftLeg: [70, -88],
    rightLeg: [-14, 10],
    leftArm: [60, 60],
    rightArm: [-60, -80],
  },
];
