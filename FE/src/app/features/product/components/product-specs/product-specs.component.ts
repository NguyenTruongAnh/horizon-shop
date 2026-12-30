import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { Product } from '../../models/product.model';
import { listSpecs } from './list-specs';

/** Brand, series, grade, scale and category; most link to the filtered list. */
@Component({
  selector: 'app-product-specs',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './product-specs.component.html',
  styleUrl: './product-specs.component.scss',
})
export class ProductSpecsComponent {
  readonly product = input.required<Product>();

  protected readonly specs = computed(() => listSpecs(this.product()));
}
