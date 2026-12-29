import { Routes } from '@angular/router';

import { ContactPageComponent } from './pages/contact-page/contact-page.component';

export const CONTACT_ROUTES: Routes = [
  {
    path: '',
    component: ContactPageComponent,
    title: 'contact.meta.title',
    data: { descriptionKey: 'contact.meta.description' },
  },
];
