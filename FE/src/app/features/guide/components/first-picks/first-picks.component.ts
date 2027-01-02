import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LucideArrowRight } from '@lucide/angular';

import { FIRST_PICKS } from '../../config/first-picks';

/** Leads newcomers to the products that suit what they want to do. */
@Component({
  selector: 'app-first-picks',
  imports: [LucideArrowRight, RouterLink, TranslocoPipe],
  templateUrl: './first-picks.component.html',
  styleUrl: './first-picks.component.scss',
})
export class FirstPicksComponent {
  protected readonly picks = FIRST_PICKS;
}
