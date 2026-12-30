import { Component, computed, input, output } from '@angular/core';
import { LucideX } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { FilterKey, ProductFilters } from '../../models/product-filters.model';
import { ProductFilterOptions } from '../../models/product-list.model';
import { FilterOption, buildFilterGroups } from '../filter-panel/filter-groups';
import { FilterChange } from '../filter-panel/filter-panel.component';

interface FilterChip {
  key: FilterKey;
  option: FilterOption;
}

/** The selected filters, each with a way to remove it. */
@Component({
  selector: 'app-active-filters',
  imports: [LucideX, TranslocoPipe],
  templateUrl: './active-filters.component.html',
  styleUrl: './active-filters.component.scss',
})
export class ActiveFiltersComponent {
  readonly filters = input.required<ProductFilters>();
  readonly options = input<ProductFilterOptions>();
  readonly filterChange = output<FilterChange>();
  readonly cleared = output<void>();

  protected readonly chips = computed<FilterChip[]>(() =>
    buildFilterGroups(this.options()).flatMap(({ key, options }) => {
      const selected: readonly string[] = this.filters()[key];
      return options
        .filter((option) => selected.includes(option.value))
        .map((option) => ({ key, option }));
    }),
  );

  protected remove({ key, option }: FilterChip): void {
    const selected: readonly string[] = this.filters()[key];
    this.filterChange.emit({ key, values: selected.filter((value) => value !== option.value) });
  }
}
