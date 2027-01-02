import { Component, Signal, computed, inject, input, output } from '@angular/core';
import { Router, RouterLink, isActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { MAIN_NAV, NavItem, PATH_MATCH } from './nav-items';

@Component({
  selector: 'app-nav-links',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './nav-links.component.html',
  styleUrl: './nav-links.component.scss',
})
export class NavLinksComponent {
  private readonly router = inject(Router);

  readonly variant = input.required<'header' | 'drawer' | 'footer'>();
  readonly navigated = output<void>();

  protected readonly mainNav = MAIN_NAV.map((item) => ({
    ...item,
    ariaCurrent: this.trackCurrent(item),
  }));

  /** 'page' on the page of the item, 'true' on another page of its section. */
  private trackCurrent(item: NavItem): Signal<'page' | 'true' | null> {
    const isOnPage = isActive(item.path, this.router, item.activeMatch);
    const isOnRelatedPage = item.relatedPath
      ? isActive(item.relatedPath, this.router, PATH_MATCH)
      : () => false;
    return computed(() => {
      if (isOnPage()) {
        return 'page';
      }
      return isOnRelatedPage() ? 'true' : null;
    });
  }
}
