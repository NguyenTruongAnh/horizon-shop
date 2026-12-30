import { ProductSort } from '../models/product-list.model';

export const PRODUCT_SORT_LABELS: Record<ProductSort, string> = {
  newest: 'product.sort.newest',
  price_asc: 'product.sort.priceAsc',
  price_desc: 'product.sort.priceDesc',
};
