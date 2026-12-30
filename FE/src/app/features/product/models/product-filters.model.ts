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

export const NO_FILTERS: ProductFilters = {
  q: '',
  category: [],
  brand: [],
  series: [],
  grade: [],
  status: [],
};
