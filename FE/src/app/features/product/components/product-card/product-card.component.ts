import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { PreferencesService } from '../../../../core/preferences/preferences.service';
import { ProductImageComponent } from '../../../../shared/components/product-image/product-image.component';
import { PRODUCT_CATEGORY_LABELS } from '../../config/product-category';
import { GRADE_NAMES } from '../../config/product-grade';
import { PRODUCT_STATUS_CONFIG } from '../../config/product-status';
import { Product } from '../../models/product.model';
import { PricePipe } from '../../pipes/price.pipe';

@Component({
  selector: 'app-product-card',
  imports: [PricePipe, ProductImageComponent, RouterLink, TranslocoPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
  /** Load the image first: for cards visible without scrolling. */
  readonly priority = input(false);
  readonly contact = output<Product>();

  protected readonly language = inject(PreferencesService).language;
  protected readonly status = computed(() => PRODUCT_STATUS_CONFIG[this.product().status]);
  /** The corner plate: the product line, which is the grade, else the series or the category. */
  protected readonly plate = computed(() => {
    const { grade, series, category } = this.product();
    return {
      text: grade ?? series?.name,
      gradeName: grade && GRADE_NAMES[grade],
      labelKey: PRODUCT_CATEGORY_LABELS[category],
    };
  });
}
