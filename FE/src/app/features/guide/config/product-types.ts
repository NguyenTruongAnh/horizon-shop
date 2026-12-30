interface ProductType {
  id: 'modelKit' | 'figure' | 'actionFigure';
  nameKey: string;
  claimKey: string;
  linkKey: string;
  /** Query params of /products. */
  filters: Readonly<Record<string, string>>;
}

export const PRODUCT_TYPES: readonly ProductType[] = [
  {
    id: 'modelKit',
    nameKey: 'guide.types.modelKit.name',
    claimKey: 'guide.types.modelKit.claim',
    linkKey: 'guide.types.modelKit.link',
    filters: { category: 'model_kit' },
  },
  {
    id: 'figure',
    nameKey: 'guide.types.figure.name',
    claimKey: 'guide.types.figure.claim',
    linkKey: 'guide.types.figure.link',
    filters: { category: 'figure' },
  },
  {
    id: 'actionFigure',
    nameKey: 'guide.types.actionFigure.name',
    claimKey: 'guide.types.actionFigure.claim',
    linkKey: 'guide.types.actionFigure.link',
    filters: { category: 'action_figure' },
  },
];
