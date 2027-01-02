export interface OtherKind {
  id: string;
  nameKey: string;
  textKey: string;
  imageUrl: string;
  capsuleColor: string;
}

const RED = 'var(--color-cut)';
const YELLOW = 'var(--color-preorder)';
const BLUE = 'var(--color-focus-on-dark)';

/** Kinds the shop does not group its products by, so they have no links. */
export const OTHER_KINDS: readonly OtherKind[] = [
  toKind('scaleModel', 'scale-model', BLUE),
  toKind('garageKit', 'garage-kit', YELLOW),
  toKind('prizeFigure', 'prize-figure', RED),
  toKind('dieCast', 'die-cast', BLUE),
  toKind('artToy', 'art-toy', YELLOW),
  toKind('gashapon', 'gashapon', RED),
];

/** The capsules waiting behind the glass of the machine, from the back to the front. */
export const MACHINE_CAPSULES: readonly { transform: string; color: string }[] = [
  { transform: 'translate(72 92) rotate(-30)', color: YELLOW },
  { transform: 'translate(118 84) rotate(20)', color: RED },
  { transform: 'translate(166 94) rotate(-12)', color: BLUE },
  { transform: 'translate(50 132) rotate(24)', color: BLUE },
  { transform: 'translate(96 130) rotate(-8)', color: RED },
  { transform: 'translate(143 131) rotate(38)', color: YELLOW },
  { transform: 'translate(190 132) rotate(-26)', color: RED },
];

function toKind(id: string, imageName: string, capsuleColor: string): OtherKind {
  return {
    id,
    nameKey: `guide.more.${id}.name`,
    textKey: `guide.more.${id}.text`,
    imageUrl: `/images/guide/kind-${imageName}.svg`,
    capsuleColor,
  };
}
