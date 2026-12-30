import { MockRoute } from '../../../core/api/mock-backend';
import { findRelatedProducts, listFilterOptions, searchProducts } from './product-search';
import { PRODUCTS } from './products';

export const PRODUCT_MOCK_ROUTES: readonly MockRoute[] = [
  {
    method: 'GET',
    path: '/products',
    respond: (params) => searchProducts(PRODUCTS, params),
  },
  {
    method: 'GET',
    path: '/product-filters',
    respond: () => listFilterOptions(PRODUCTS),
  },
  {
    method: 'GET',
    path: '/products/:slug',
    respond: (_params, { slug }) => PRODUCTS.find((product) => product.slug === slug),
  },
  {
    method: 'GET',
    path: '/products/:slug/related',
    respond: (_params, { slug }) => findRelatedProducts(PRODUCTS, slug),
  },
];
