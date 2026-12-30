import { Component, computed, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { PRODUCT_CATEGORY_LABELS } from '../../config/product-category';
import { GRADE_NAMES } from '../../config/product-grade';
import { Product } from '../../models/product.model';

/**
 * The product line, on a plate that grows out of the heavy bracket of a status
 * frame: the grade, else the series or the category. Takes the frame colors.
 */
@Component({
  selector: 'app-product-plate',
  imports: [TranslocoPipe],
  templateUrl: './product-plate.component.html',
  styleUrl: './product-plate.component.scss',
})
export class ProductPlateComponent {
  readonly product = input.required<Product>();

  protected readonly plate = computed(() => {
    const { grade, series, category } = this.product();
    return {
      text: grade ?? series?.name,
      gradeName: grade && GRADE_NAMES[grade],
      labelKey: PRODUCT_CATEGORY_LABELS[category],
    };
  });
}
