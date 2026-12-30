import { Component, computed, input } from '@angular/core';
import { LucideLayoutGrid } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { DrawerComponent } from '../../../../shared/components/drawer/drawer.component';
import { CatalogMenuComponent } from '../../components/catalog-menu/catalog-menu.component';
import {
  PRODUCT_CATEGORIES,
  PRODUCT_STATUSES,
  ProductCategory,
  ProductStatus,
} from '../../models/product.model';
import { ProductFilters } from '../../models/product-filters.model';
import { QueryParam, toKnownValues, toSingleValue, toValues } from './query-param';

@Component({
  selector: 'app-product-list-page',
  imports: [CatalogMenuComponent, DrawerComponent, LucideLayoutGrid, TranslocoPipe],
  templateUrl: './product-list-page.component.html',
  styleUrl: './product-list-page.component.scss',
})
export class ProductListPageComponent {
  // Bound from the query params by the router.
  readonly q = input('', { transform: toSingleValue });
  readonly category = input<readonly ProductCategory[], QueryParam>([], {
    transform: toKnownValues(PRODUCT_CATEGORIES),
  });
  readonly brand = input<readonly string[], QueryParam>([], { transform: toValues });
  readonly series = input<readonly string[], QueryParam>([], { transform: toValues });
  readonly grade = input<readonly string[], QueryParam>([], { transform: toValues });
  readonly status = input<readonly ProductStatus[], QueryParam>([], {
    transform: toKnownValues(PRODUCT_STATUSES),
  });

  protected readonly filters = computed<ProductFilters>(() => ({
    q: this.q(),
    category: this.category(),
    brand: this.brand(),
    series: this.series(),
    grade: this.grade(),
    status: this.status(),
  }));
}
