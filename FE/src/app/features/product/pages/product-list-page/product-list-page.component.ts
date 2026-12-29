import { Component, computed, input } from '@angular/core';
import { LucideLayoutGrid } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { DrawerComponent } from '../../../../shared/components/drawer/drawer.component';
import { CatalogMenuComponent } from '../../components/catalog-menu/catalog-menu.component';
import { CatalogFilters } from '../../models/catalog.model';

@Component({
  selector: 'app-product-list-page',
  imports: [CatalogMenuComponent, DrawerComponent, LucideLayoutGrid, TranslocoPipe],
  templateUrl: './product-list-page.component.html',
  styleUrl: './product-list-page.component.scss',
})
export class ProductListPageComponent {
  // Bound from the query params by the router.
  readonly category = input<string>();
  readonly brand = input<string>();
  readonly series = input<string>();
  readonly grade = input<string>();

  protected readonly filters = computed<CatalogFilters>(() => ({
    category: this.category(),
    brand: this.brand(),
    series: this.series(),
    grade: this.grade(),
  }));
}
