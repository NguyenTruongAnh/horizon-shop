import { Component, computed, inject, input, output } from '@angular/core';
import { LucideX } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { PreferencesService } from '../../../../core/preferences/preferences.service';
import { parsePriceRange } from '../../models/price-range';
import { FilterKey, ProductFilters } from '../../models/product-filters.model';
import { ProductFilterOptions } from '../../models/product-list.model';
import { FilterOption, buildFilterGroups } from '../filter-panel/filter-groups';
import { describePriceRange } from '../../pipes/price-range-label';

export interface FilterChange {
  key: FilterKey;
  values: readonly string[];
}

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

  private readonly language = inject(PreferencesService).language;

  protected readonly chips = computed<FilterChip[]>(() =>
    buildFilterGroups(this.options()).flatMap<FilterChip>(({ key, options }) => {
      const selected: readonly string[] = this.filters()[key];
      if (key === 'price') {
        return selected.map((value) => ({ key, option: this.toPriceOption(value) }));
      }
      return options
        .filter((option) => selected.includes(option.value))
        .map((option) => ({ key, option }));
    }),
  );

  private toPriceOption(value: string): FilterOption {
    const label = describePriceRange(parsePriceRange(value), this.language());
    return { value, labelKey: label.key, labelParams: label.params };
  }

  protected remove({ key, option }: FilterChip): void {
    const selected: readonly string[] = this.filters()[key];
    this.filterChange.emit({ key, values: selected.filter((value) => value !== option.value) });
  }
}
