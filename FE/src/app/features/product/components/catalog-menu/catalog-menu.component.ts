import { Component, computed, input, linkedSignal, output, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideChevronDown } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { CATALOG_MENU } from '../../config/catalog-menu';
import { CatalogFilters } from '../../models/catalog.model';
import { ProductFilters } from '../../models/product-filters.model';
import { findActiveGroup, isExactMatch } from './catalog-filters';

/**
 * Product categories. At most one group is open: at first the current one, or the
 * first one when nothing is filtered.
 */
@Component({
  selector: 'app-catalog-menu',
  imports: [LucideChevronDown, RouterLink, TranslocoPipe],
  templateUrl: './catalog-menu.component.html',
  styleUrl: './catalog-menu.component.scss',
})
export class CatalogMenuComponent {
  readonly filters = input.required<ProductFilters>();
  readonly navigated = output<void>();

  protected readonly groups = CATALOG_MENU;
  /** Decorative part codes (A, A1, A2...), like on a model kit runner. */
  protected readonly groupCodes = 'ABCDEFGHIJ';
  protected readonly isUnfiltered = computed(() => this.isCurrent({}));
  /**
   * Id of the open group, '' for none. Chosen once, on arrival: later only the visitor
   * opens or closes a group, so the filters below never move under the pointer.
   */
  protected readonly openGroupId = linkedSignal(() => untracked(() => this.findFirstOpenGroup()));

  protected isCurrent(filters: CatalogFilters): boolean {
    return isExactMatch(filters, this.filters());
  }

  protected toggleGroup(id: string): void {
    this.openGroupId.set(this.openGroupId() === id ? '' : id);
  }

  private findFirstOpenGroup(): string {
    return this.isUnfiltered()
      ? this.groups[0].id
      : (findActiveGroup(this.groups, this.filters())?.id ?? '');
  }
}
