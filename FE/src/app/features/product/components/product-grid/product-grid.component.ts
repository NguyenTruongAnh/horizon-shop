import { booleanAttribute, Component, computed, input, output } from '@angular/core';

import { Product } from '../../models/product.model';
import { ProductCardSkeletonComponent } from '../product-card-skeleton/product-card-skeleton.component';
import { ProductCardComponent } from '../product-card/product-card.component';

/** A short list of small cards, up to four in a row (six with oneRow). */
@Component({
  selector: 'app-product-grid',
  imports: [ProductCardComponent, ProductCardSkeletonComponent],
  templateUrl: './product-grid.component.html',
  styleUrl: './product-grid.component.scss',
})
export class ProductGridComponent {
  /** Undefined while loading. */
  readonly products = input.required<readonly Product[] | undefined>();
  /** Cards to keep room for while loading. */
  readonly skeletonCount = input(0);
  /** For a list of six: one row from 768px, which hides the last two below 1280px. */
  readonly oneRow = input(false, { transform: booleanAttribute });
  readonly contact = output<Product>();

  protected readonly skeletons = computed(() =>
    Array.from({ length: this.skeletonCount() }, (_, index) => index),
  );
}
