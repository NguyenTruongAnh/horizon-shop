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
}

/** The filters without the search text. */
export type FilterKey = Exclude<keyof ProductFilters, 'q'>;
export const FILTER_KEYS: readonly FilterKey[] = ['category', 'brand', 'series', 'grade', 'status'];

export const NO_FILTERS: ProductFilters = {
  q: '',
  category: [],
  brand: [],
  series: [],
  grade: [],
  status: [],
};

/** Number of selected values, without the search text. */
export function countFilters(filters: ProductFilters): number {
  return FILTER_KEYS.reduce((count, key) => count + filters[key].length, 0);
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
