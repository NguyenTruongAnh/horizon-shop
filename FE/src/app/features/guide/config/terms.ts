interface Term {
  id: string;
  nameKey: string;
  textKey: string;
}

interface BuildStep extends Term {
  imageUrl: string;
}

/** Words of building a kit, in the order a builder meets them. */
export const BUILD_STEPS: readonly BuildStep[] = [
  toStep('runner', 'runner'),
  toStep('nipper', 'nipper'),
  toStep('gate', 'gate'),
  toStep('snapFit', 'snap-fit'),
  toStep('panelLine', 'panel-line'),
  toStep('decal', 'decal'),
];

/** Words that are not about building. */
export const OTHER_TERMS = {
  pvc: toTerm('pvc'),
  preOrder: toTerm('preOrder'),
} as const;

function toTerm(id: string): Term {
  return { id, nameKey: `guide.terms.${id}.name`, textKey: `guide.terms.${id}.text` };
}

function toStep(id: string, imageName: string): BuildStep {
  return { ...toTerm(id), imageUrl: `/images/guide/step-${imageName}.svg` };
}
