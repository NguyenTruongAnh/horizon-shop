interface FirstPick {
  id: string;
  wishKey: string;
  answerKey: string;
  /** Query params of /products. */
  filters: Readonly<Record<string, string>>;
}

/** What a newcomer wants, and the products that suit it. */
export const FIRST_PICKS: readonly FirstPick[] = [
  toPick('build', { category: 'model_kit', series: 'gundam', grade: 'hg' }),
  toPick('display', { category: 'figure' }),
  toPick('pose', { category: 'action_figure' }),
];

function toPick(id: string, filters: FirstPick['filters']): FirstPick {
  return {
    id,
    wishKey: `guide.start.${id}.wish`,
    answerKey: `guide.start.${id}.answer`,
    filters,
  };
}
