import { Routes } from '@angular/router';

import { BrandsPageComponent } from './pages/brands-page/brands-page.component';

export const BRANDS_ROUTES: Routes = [
  {
    path: '',
    component: BrandsPageComponent,
    title: 'brands.meta.title',
    data: { descriptionKey: 'brands.meta.description' },
  },
];
