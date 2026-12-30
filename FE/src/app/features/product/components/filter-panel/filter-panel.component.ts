import { Component, computed, input, linkedSignal, output, signal } from '@angular/core';
import { LucideChevronDown } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { PriceRange, parsePriceRange, toPriceRangeText } from '../../models/price-range';
import {
  FilterKey,
  FilterSelection,
  NO_FILTERS,
  ProductFilters,
  countFilters,
  hasSameFilters,
  mergeChoices,
} from '../../models/product-filters.model';
import { ProductFilterOptions } from '../../models/product-list.model';
import { PriceSliderComponent } from '../price-slider/price-slider.component';
import { FilterGroup, FilterOption, buildFilterGroups } from './filter-groups';

/** Open at first; the other groups open by hand, or when they have a selected value. */
const OPEN_GROUPS: readonly FilterKey[] = ['status', 'category', 'price'];
/** Longer groups show only this many options until asked for more. */
const SHORT_LIST_SIZE = 6;

/**
 * Filters of the product list. Choices are collected here and leave together through
 * apply(), so that picking several costs one request. The button is projected.
 */
@Component({
  selector: 'app-filter-panel',
  imports: [LucideChevronDown, PriceSliderComponent, TranslocoPipe],
  templateUrl: './filter-panel.component.html',
  styleUrl: './filter-panel.component.scss',
})
export class FilterPanelComponent {
  readonly filters = input.required<ProductFilters>();
  /** Undefined until loaded: the panel then shows only the fixed filters. */
  readonly options = input<ProductFilterOptions>();
  readonly applied = output<FilterSelection>();

  /** The choices so far. They survive when the filters of the list change elsewhere. */
  private readonly draft = linkedSignal<ProductFilters, FilterSelection>({
    source: this.filters,
    computation: (filters, previous) =>
      previous ? mergeChoices(previous.value, previous.source, filters) : filters,
  });
  readonly draftCount = computed(() => countFilters(this.draft()));
  readonly hasChanges = computed(() => !hasSameFilters(this.draft(), this.filters()));

  protected readonly groups = computed(() =>
    // The slider needs the highest price.
    buildFilterGroups(this.options()).filter(({ key }) => key !== 'price' || this.options()),
  );
  protected readonly longLists = signal<ReadonlySet<FilterKey>>(new Set());
  protected readonly shortListSize = SHORT_LIST_SIZE;
  /** Groups opened or closed by hand. */
  private readonly openByHand = signal<Partial<Record<FilterKey, boolean>>>({});

  protected readonly priceRange = computed(() => parsePriceRange(this.draft().price[0]));

  apply(): void {
    if (this.hasChanges()) {
      this.applied.emit(this.draft());
    }
  }

  /** Forgets the choices that were not applied. */
  reset(): void {
    this.draft.set(this.filters());
  }

  clear(): void {
    this.draft.set(NO_FILTERS);
  }

  protected isGroupOpen(key: FilterKey): boolean {
    return (
      this.openByHand()[key] ?? (OPEN_GROUPS.includes(key) || this.selectedValues(key).length > 0)
    );
  }

  protected toggleGroup(key: FilterKey): void {
    this.setGroupOpen(key, !this.isGroupOpen(key));
  }

  /** Selected options stay in sight in a short list, also while being removed. */
  protected visibleOptions(group: FilterGroup): readonly FilterOption[] {
    if (this.longLists().has(group.key)) {
      return group.options;
    }
    return group.options.filter(
      ({ value }, index) =>
        index < SHORT_LIST_SIZE ||
        this.isSelected(group.key, value) ||
        (this.filters()[group.key] as readonly string[]).includes(value),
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
    this.draft.update((draft) => ({ ...draft, [key]: values }));
  }

  protected changePrice(range: PriceRange | undefined): void {
    this.setGroupOpen('price', true);
    this.draft.update((draft) => ({ ...draft, price: range ? [toPriceRangeText(range)] : [] }));
  }

  private setGroupOpen(key: FilterKey, isOpen: boolean): void {
    this.openByHand.update((groups) => ({ ...groups, [key]: isOpen }));
  }

  protected selectedValues(key: FilterKey): readonly string[] {
    return this.draft()[key];
  }
}
