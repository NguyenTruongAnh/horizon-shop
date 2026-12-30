import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { PreferencesService } from '../../../../core/preferences/preferences.service';
import { ProductImageComponent } from '../../../../shared/components/product-image/product-image.component';
import { PRODUCT_STATUS_CONFIG } from '../../config/product-status';
import { Product } from '../../models/product.model';
import { PricePipe } from '../../pipes/price.pipe';
import { ProductPlateComponent } from '../product-plate/product-plate.component';

@Component({
  selector: 'app-product-card',
  imports: [PricePipe, ProductImageComponent, ProductPlateComponent, RouterLink, TranslocoPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
  /** Load the image first: for cards visible without scrolling. */
  readonly priority = input(false);
  readonly contact = output<Product>();

  protected readonly language = inject(PreferencesService).language;
  /** May break after a dot between words, as in Portrait.Of.Pirates (zero-width space). */
  protected readonly name = computed(() =>
    this.product().name.replace(/(?<=\p{L}{2})\.(?=\p{L}{3})/gu, '.\u200b'),
  );
  protected readonly status = computed(() => PRODUCT_STATUS_CONFIG[this.product().status]);
}
