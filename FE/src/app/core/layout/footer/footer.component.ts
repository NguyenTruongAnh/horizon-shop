import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideMessageCircle, LucidePhone } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { CONTACT } from '../../config/contact.config';
import { NavLinksComponent } from '../nav-links/nav-links.component';
import { FacebookIconComponent } from '../../../shared/components/facebook-icon/facebook-icon.component';

@Component({
  selector: 'app-footer',
  imports: [
    FacebookIconComponent,
    LucideMessageCircle,
    LucidePhone,
    NavLinksComponent,
    RouterLink,
    TranslocoPipe,
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly contact = CONTACT;
}
