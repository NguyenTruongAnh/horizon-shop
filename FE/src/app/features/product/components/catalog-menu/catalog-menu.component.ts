import { Component, computed, input, linkedSignal, output, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideChevronDown } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { CATALOG_MENU } from '../../config/catalog-menu';
import { CatalogFilters } from '../../models/catalog.model';
import { ProductFilters } from '../../models/product-filters.model';
import { findActiveGroup, isExactMatch } from './catalog-filters';

/**
 * Product categories. At most one group is open: the current one, or the first
 * one while nothing is filtered.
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
  /** Active group id. "all" is separate from the first group, which it opens. */
  private readonly activeSection = computed(() =>
    this.isUnfiltered() ? 'all' : (findActiveGroup(this.groups, this.filters())?.id ?? 'none'),
  );
  /**
   * Changes when the visitor moves in the catalog, not when only the status does.
   * Text, so that equal filters in new arrays do not count as a move.
   */
  private readonly menuPosition = computed(() => {
    const { q, category, brand, series, grade } = this.filters();
    return JSON.stringify([q, category, brand, series, grade]);
  });
  /**
   * The visitor's own choice: a group id, '' for all closed, null for no choice.
   * Moving to another menu position resets it, unless no group matches there.
   */
  private readonly chosenGroupId = linkedSignal<string, string | null>({
    source: this.menuPosition,
    computation: (_position, previous) =>
      // Untracked: only a move may reset the choice.
      untracked(this.activeSection) === 'none' ? (previous?.value ?? null) : null,
  });
  protected readonly openGroupId = computed(() => {
    const section = this.activeSection();
    return this.chosenGroupId() ?? (section === 'all' ? this.groups[0].id : section);
  });

  protected isCurrent(filters: CatalogFilters): boolean {
    return isExactMatch(filters, this.filters());
  }

  protected toggleGroup(id: string): void {
    this.chosenGroupId.set(this.openGroupId() === id ? '' : id);
  }
}
