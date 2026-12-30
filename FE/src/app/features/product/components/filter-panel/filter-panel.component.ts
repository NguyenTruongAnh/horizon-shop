import { Component, computed, input, output, signal } from '@angular/core';
import { LucideChevronDown } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { FilterKey, ProductFilters } from '../../models/product-filters.model';
import { ProductFilterOptions } from '../../models/product-list.model';
import { FilterGroup, FilterOption, buildFilterGroups } from './filter-groups';

export interface FilterChange {
  key: FilterKey;
  values: readonly string[];
}

/** Open at first; the other groups open by hand, or when they have a selected value. */
const OPEN_GROUPS: readonly FilterKey[] = ['status', 'category'];
/** Longer groups show only this many options until asked for more. */
const SHORT_LIST_SIZE = 6;

/** Filters of the product list. Every choice applies at once. */
@Component({
  selector: 'app-filter-panel',
  imports: [LucideChevronDown, TranslocoPipe],
  templateUrl: './filter-panel.component.html',
  styleUrl: './filter-panel.component.scss',
})
export class FilterPanelComponent {
  readonly filters = input.required<ProductFilters>();
  /** Undefined until loaded: the panel then shows only the fixed filters. */
  readonly options = input<ProductFilterOptions>();
  readonly filterChange = output<FilterChange>();

  protected readonly groups = computed(() => buildFilterGroups(this.options()));
  protected readonly longLists = signal<ReadonlySet<FilterKey>>(new Set());
  protected readonly shortListSize = SHORT_LIST_SIZE;
  /** Groups opened or closed by hand. */
  private readonly openByHand = signal<Partial<Record<FilterKey, boolean>>>({});

  protected isGroupOpen(key: FilterKey): boolean {
    return (
      this.openByHand()[key] ?? (OPEN_GROUPS.includes(key) || this.selectedValues(key).length > 0)
    );
  }

  protected toggleGroup(key: FilterKey): void {
    this.setGroupOpen(key, !this.isGroupOpen(key));
  }

  /** A selected option is always in sight, also in a short list. */
  protected visibleOptions(group: FilterGroup): readonly FilterOption[] {
    if (this.longLists().has(group.key)) {
      return group.options;
    }
    return group.options.filter(
      (option, index) => index < SHORT_LIST_SIZE || this.isSelected(group.key, option.value),
    );
  }

  protected toggleLongList(key: FilterKey): void {
    this.longLists.update((keys) => {
      const next = new Set(keys);
      if (!next.delete(key)) {
        next.add(key);
      }
      return next;
    });
  }

  protected isSelected(key: FilterKey, value: string): boolean {
    return this.selectedValues(key).includes(value);
  }

  protected toggle(key: FilterKey, value: string): void {
    const selected = this.selectedValues(key);
    const values = selected.includes(value)
      ? selected.filter((item) => item !== value)
      : [...selected, value];
    // Removing the last value must not close the group under the pointer.
    this.setGroupOpen(key, true);
    this.filterChange.emit({ key, values });
  }

  private setGroupOpen(key: FilterKey, isOpen: boolean): void {
    this.openByHand.update((groups) => ({ ...groups, [key]: isOpen }));
  }

  private selectedValues(key: FilterKey): readonly string[] {
    return this.filters()[key];
  }
}
