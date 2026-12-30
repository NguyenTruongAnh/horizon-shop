import { Routes } from '@angular/router';

import { GuidePageComponent } from './pages/guide-page/guide-page.component';

export const GUIDE_ROUTES: Routes = [
  {
    path: '',
    component: GuidePageComponent,
    title: 'guide.meta.title',
    data: { descriptionKey: 'guide.meta.description' },
  },
];
