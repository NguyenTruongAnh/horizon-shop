/** Prices in VND, both ends included. */
export interface PriceRange {
  from: number;
  /** Missing: no upper limit. */
  to?: number;
}

/** Reads "500000-2000000" or "500000-"; undefined for anything else, and for every price. */
export function parsePriceRange(text: string | undefined): PriceRange | undefined {
  const match = /^(\d{1,12})-(\d{1,12})?$/.exec(text ?? '');
  if (!match) {
    return undefined;
  }
  const from = Number(match[1]);
  const to = match[2] === undefined ? undefined : Number(match[2]);
  const isUnlimited = from === 0 && to === undefined;
  const isReversed = to !== undefined && to < from;
  return isUnlimited || isReversed ? undefined : { from, to };
}

/** As in the URL and the API query. */
export function toPriceRangeText({ from, to }: PriceRange): string {
  return `${from}-${to ?? ''}`;
}
