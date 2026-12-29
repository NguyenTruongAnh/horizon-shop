import { Routes } from '@angular/router';

import { ProductListPageComponent } from './pages/product-list-page/product-list-page.component';

export const PRODUCT_ROUTES: Routes = [
  {
    path: '',
    component: ProductListPageComponent,
    title: 'product.meta.listTitle',
    data: { descriptionKey: 'product.meta.listDescription' },
  },
];
