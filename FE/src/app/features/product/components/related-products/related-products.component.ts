import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { Product } from '../../models/product.model';
import { ProductGridComponent } from '../product-grid/product-grid.component';

/** Small cards of similar products, below the product itself. */
@Component({
  selector: 'app-related-products',
  imports: [ProductGridComponent, TranslocoPipe],
  templateUrl: './related-products.component.html',
  styleUrl: './related-products.component.scss',
})
export class RelatedProductsComponent {
  readonly products = input.required<readonly Product[]>();
  readonly contact = output<Product>();
}
