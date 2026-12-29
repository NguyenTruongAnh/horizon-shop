import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideChevronDown } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { CATALOG_MENU } from '../../config/catalog-menu';
import { CatalogFilters } from '../../models/catalog.model';
import { findActiveGroup, hasSameFilters } from './catalog-filters';

/** Product categories. One group is open at a time, starting with the current one. */
@Component({
  selector: 'app-catalog-menu',
  imports: [LucideChevronDown, RouterLink, TranslocoPipe],
  templateUrl: './catalog-menu.component.html',
  styleUrl: './catalog-menu.component.scss',
})
export class CatalogMenuComponent {
  readonly filters = input.required<CatalogFilters>();
  readonly navigated = output<void>();

  protected readonly groups = CATALOG_MENU;
  /** Decorative part codes (A, A1, A2...), like on a model kit runner. */
  protected readonly groupCodes = 'ABCDEFGHIJ';
  protected readonly openGroupId = linkedSignal(
    () => (findActiveGroup(this.groups, this.filters()) ?? this.groups[0]).id,
  );
  protected readonly isUnfiltered = computed(() => this.isCurrent({}));

  protected isCurrent(filters: CatalogFilters): boolean {
    return hasSameFilters(filters, this.filters());
  }

  protected toggleGroup(id: string): void {
    this.openGroupId.update((openId) => (openId === id ? '' : id));
  }
}
