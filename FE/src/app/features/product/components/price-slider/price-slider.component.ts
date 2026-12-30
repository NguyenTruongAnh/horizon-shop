import { Component, computed, inject, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { PreferencesService } from '../../../../core/preferences/preferences.service';
import { PriceRange } from '../../models/price-range';
import { describePriceRange } from '../../pipes/price-range-label';
import { PricePipe } from '../../pipes/price.pipe';

const STEP = 100_000;

/** A rail with two handles: the lowest and the highest price. */
@Component({
  selector: 'app-price-slider',
  imports: [PricePipe, TranslocoPipe],
  templateUrl: './price-slider.component.html',
  styleUrl: './price-slider.component.scss',
})
export class PriceSliderComponent {
  /** Undefined: every price. */
  readonly range = input.required<PriceRange | undefined>();
  readonly maxPrice = input.required<number>();
  readonly rangeChange = output<PriceRange | undefined>();

  protected readonly language = inject(PreferencesService).language;
  protected readonly step = STEP;
  /** The end of the rail, on a whole step. It stands for "no upper limit". */
  protected readonly end = computed(() => Math.max(1, Math.ceil(this.maxPrice() / STEP)) * STEP);
  protected readonly from = computed(() => Math.min(this.range()?.from ?? 0, this.end() - STEP));
  protected readonly to = computed(() =>
    Math.max(this.from() + STEP, Math.min(this.range()?.to ?? this.end(), this.end())),
  );
  protected readonly label = computed(() => describePriceRange(this.range(), this.language()));

  /** Moves one limit. The other keeps its exact value, also one between two steps. */
  protected changeFrom(handle: HTMLInputElement): void {
    const to = this.range()?.to;
    const highest = Math.floor(((to ?? this.end()) - STEP) / STEP) * STEP;
    this.change(handle, Math.max(0, Math.min(handle.valueAsNumber, highest)), (from) => ({
      from,
      to,
    }));
  }

  protected changeTo(handle: HTMLInputElement): void {
    const from = this.range()?.from ?? 0;
    const lowest = Math.ceil((from + STEP) / STEP) * STEP;
    this.change(handle, Math.max(handle.valueAsNumber, lowest), (to) => ({
      from,
      to: to < this.end() ? to : undefined,
    }));
  }

  private change(
    handle: HTMLInputElement,
    value: number,
    toRange: (value: number) => PriceRange,
  ): void {
    // The handles cannot pass each other: put back the one that tried.
    handle.value = String(value);
    const range = toRange(value);
    this.rangeChange.emit(range.from === 0 && range.to === undefined ? undefined : range);
  }
}
