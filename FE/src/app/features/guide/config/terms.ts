export interface Term {
  nameKey: string;
  textKey: string;
}

export const TERMS: readonly Term[] = [
  { nameKey: 'guide.terms.runner.name', textKey: 'guide.terms.runner.text' },
  { nameKey: 'guide.terms.nipper.name', textKey: 'guide.terms.nipper.text' },
  { nameKey: 'guide.terms.gate.name', textKey: 'guide.terms.gate.text' },
  { nameKey: 'guide.terms.snapFit.name', textKey: 'guide.terms.snapFit.text' },
  { nameKey: 'guide.terms.decal.name', textKey: 'guide.terms.decal.text' },
  { nameKey: 'guide.terms.panelLine.name', textKey: 'guide.terms.panelLine.text' },
  { nameKey: 'guide.terms.pvc.name', textKey: 'guide.terms.pvc.text' },
  { nameKey: 'guide.terms.preOrder.name', textKey: 'guide.terms.preOrder.text' },
];

/** Kinds the shop does not group its products by, so they have no links. */
export const OTHER_KINDS: readonly Term[] = [
  { nameKey: 'guide.more.scaleModel.name', textKey: 'guide.more.scaleModel.text' },
  { nameKey: 'guide.more.garageKit.name', textKey: 'guide.more.garageKit.text' },
  { nameKey: 'guide.more.prizeFigure.name', textKey: 'guide.more.prizeFigure.text' },
  { nameKey: 'guide.more.dieCast.name', textKey: 'guide.more.dieCast.text' },
  { nameKey: 'guide.more.artToy.name', textKey: 'guide.more.artToy.text' },
  { nameKey: 'guide.more.gashapon.name', textKey: 'guide.more.gashapon.text' },
];
