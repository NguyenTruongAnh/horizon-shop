import { ProductFilterOptions } from './product-list.model';
import { ProductCategory, ProductStatus } from './product.model';

/** Search and filters in the URL of /products. An empty value means "not filtered". */
export interface ProductFilters {
  q: string;
  category: readonly ProductCategory[];
  brand: readonly string[];
  series: readonly string[];
  grade: readonly string[];
  status: readonly ProductStatus[];
  /** At most one range, as text: see price-range.ts. */
  price: readonly string[];
}

/** The filters without the search text. */
export type FilterSelection = Omit<ProductFilters, 'q'>;
export type FilterKey = keyof FilterSelection;
export const FILTER_KEYS: readonly FilterKey[] = [
  'category',
  'brand',
  'series',
  'grade',
  'status',
  'price',
];

export const NO_FILTERS: ProductFilters = {
  q: '',
  category: [],
  brand: [],
  series: [],
  grade: [],
  status: [],
  price: [],
};

/** Number of selected values, without the search text. */
export function countFilters(filters: FilterSelection): number {
  return FILTER_KEYS.reduce((count, key) => count + filters[key].length, 0);
}

/** Whether both have the same values, in any order. */
export function hasSameFilters(a: FilterSelection, b: FilterSelection): boolean {
  return FILTER_KEYS.every(
    (key) =>
      a[key].length === b[key].length &&
      (a[key] as readonly string[]).every((value) => (b[key] as readonly string[]).includes(value)),
  );
}

/**
 * Carries choices that are not applied yet over to newly applied filters: only what
 * changed between the two applied sets changes in the choices.
 */
export function mergeChoices(
  choices: FilterSelection,
  before: FilterSelection,
  after: FilterSelection,
): FilterSelection {
  return {
    category: mergeValues(choices.category, before.category, after.category),
    brand: mergeValues(choices.brand, before.brand, after.brand),
    series: mergeValues(choices.series, before.series, after.series),
    grade: mergeValues(choices.grade, before.grade, after.grade),
    status: mergeValues(choices.status, before.status, after.status),
    // One value at most, so a new one replaces the choice.
    price: before.price[0] === after.price[0] ? choices.price : after.price,
  };
}

function mergeValues<T>(
  choices: readonly T[],
  before: readonly T[],
  after: readonly T[],
): readonly T[] {
  const kept = choices.filter((value) => after.includes(value) || !before.includes(value));
  const added = after.filter((value) => !before.includes(value) && !kept.includes(value));
  return [...kept, ...added];
}

/** Drops values that are not among the options, as the API does. */
export function keepKnownFilters(
  filters: ProductFilters,
  { brands, series, grades }: ProductFilterOptions,
): ProductFilters {
  const knownBrands = brands.map(({ slug }) => slug);
  const knownSeries = series.map(({ slug }) => slug);
  const knownGrades = grades.map((grade) => grade.toLowerCase());
  return {
    ...filters,
    brand: filters.brand.filter((value) => knownBrands.includes(value)),
    series: filters.series.filter((value) => knownSeries.includes(value)),
    grade: filters.grade.filter((value) => knownGrades.includes(value)),
  };
}
