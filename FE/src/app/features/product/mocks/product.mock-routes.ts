import { MockRoute } from '../../../core/api/mock-backend';
import { listFilterOptions, searchProducts } from './product-search';
import { PRODUCTS } from './products';

export const PRODUCT_MOCK_ROUTES: readonly MockRoute[] = [
  {
    method: 'GET',
    path: '/products',
    respond: (params) => searchProducts(PRODUCTS, params),
  },
  {
    method: 'GET',
    path: '/products/filter-options',
    respond: () => listFilterOptions(PRODUCTS),
  },
];
