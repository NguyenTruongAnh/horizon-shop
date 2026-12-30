import { NamedSlug } from './product.model';
import { ProductFilters } from './product-filters.model';

export const PRODUCT_SORTS = ['newest', 'price_asc', 'price_desc'] as const;
export type ProductSort = (typeof PRODUCT_SORTS)[number];

export const DEFAULT_SORT: ProductSort = 'newest';
export const PAGE_SIZE = 12;

export interface ProductListQuery extends ProductFilters {
  sort: ProductSort;
  page: number;
}

/** Filter values that are data: they change without a code change. */
export interface ProductFilterOptions {
  brands: readonly NamedSlug[];
  series: readonly NamedSlug[];
  /** As shown: HG. */
  grades: readonly string[];
  /** Highest price of all products, in VND. */
  maxPrice: number;
}
