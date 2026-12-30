import { Routes } from '@angular/router';

import { NotFoundComponent } from './core/error/not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadChildren: () => import('./features/home/home.routes').then((m) => m.HOME_ROUTES),
  },
  {
    path: 'products',
    loadChildren: () => import('./features/product/product.routes').then((m) => m.PRODUCT_ROUTES),
  },
  {
    path: 'guide',
    loadChildren: () => import('./features/guide/guide.routes').then((m) => m.GUIDE_ROUTES),
  },
  {
    path: 'brands',
    loadChildren: () => import('./features/guide/brands.routes').then((m) => m.BRANDS_ROUTES),
  },
  {
    path: 'contact',
    loadChildren: () => import('./features/contact/contact.routes').then((m) => m.CONTACT_ROUTES),
  },
  { path: '**', component: NotFoundComponent, title: 'common.errors.notFoundTitle' },
];
