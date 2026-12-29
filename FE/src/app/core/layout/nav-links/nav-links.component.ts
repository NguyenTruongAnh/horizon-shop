import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { MAIN_NAV, SHORTCUT_NAV } from './nav-items';

@Component({
  selector: 'app-nav-links',
  imports: [RouterLink, RouterLinkActive, TranslocoPipe],
  templateUrl: './nav-links.component.html',
  styleUrl: './nav-links.component.scss',
})
export class NavLinksComponent {
  readonly variant = input.required<'header' | 'drawer' | 'footer'>();
  readonly navigated = output<void>();

  protected readonly mainNav = MAIN_NAV;
  protected readonly shortcutNav = SHORTCUT_NAV;
}
