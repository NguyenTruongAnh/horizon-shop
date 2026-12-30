import { HttpBackend } from '@angular/common/http';
import { Provider } from '@angular/core';

import { PRODUCT_MOCK_ROUTES } from '../../features/product/mocks/product.mock-routes';
import { MOCK_ROUTES, MockBackend } from './mock-backend';

export const MOCK_PROVIDERS: Provider[] = [
  { provide: MOCK_ROUTES, useValue: PRODUCT_MOCK_ROUTES },
  { provide: HttpBackend, useClass: MockBackend },
];
