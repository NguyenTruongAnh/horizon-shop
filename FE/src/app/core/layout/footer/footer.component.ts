import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { NavLinksComponent } from '../nav-links/nav-links.component';

@Component({
  selector: 'app-footer',
  imports: [NavLinksComponent, TranslocoPipe],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {}
