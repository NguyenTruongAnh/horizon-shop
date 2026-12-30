import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideMessageCircle, LucidePhone } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { CONTACT } from '../../../../core/config/contact.config';
import { FacebookIconComponent } from '../../../../shared/components/facebook-icon/facebook-icon.component';

@Component({
  selector: 'app-contact-page',
  imports: [FacebookIconComponent, LucideMessageCircle, LucidePhone, RouterLink, TranslocoPipe],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss',
})
export class ContactPageComponent {
  protected readonly contact = CONTACT;
}
