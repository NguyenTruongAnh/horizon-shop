import { parsePriceRange } from '../../models/price-range';

/** What the router binds: missing, given once, or repeated (brand=a&brand=b). */
export type QueryParam = string | readonly string[] | undefined;

/** All values of a query param, without blanks and duplicates. */
export function toValues(param: QueryParam): readonly string[] {
  const values = typeof param === 'string' ? [param] : (param ?? []);
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

/** For params that accept one value: the first one wins. */
export function toSingleValue(param: QueryParam): string {
  return toValues(param)[0] ?? '';
}

/** For params with a fixed set of values: unknown ones are ignored. */
export function toKnownValues<T extends string>(
  knownValues: readonly T[],
): (param: QueryParam) => readonly T[] {
  return (param) => {
    const values = toValues(param);
    return knownValues.filter((known) => values.includes(known));
  };
}

/** The first valid price range, as a list like the other filters. */
export function toPriceRange(param: QueryParam): readonly string[] {
  return toValues(param)
    .filter((value) => parsePriceRange(value))
    .slice(0, 1);
}

/** A page number from 1; anything else is the first page. */
export function toPage(param: QueryParam): number {
  const page = Number(toSingleValue(param));
  return Number.isInteger(page) && page >= 1 ? page : 1;
}
