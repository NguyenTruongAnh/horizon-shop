import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Params, Router } from '@angular/router';
import {
  LucideChevronDown,
  LucideLayoutGrid,
  LucideSearchX,
  LucideSlidersHorizontal,
  LucideTriangleAlert,
  LucideX,
} from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { PagedResult } from '../../../../core/api/paged-result.model';
import { DrawerComponent } from '../../../../shared/components/drawer/drawer.component';
import { LoadingIndicatorComponent } from '../../../../shared/components/loading-indicator/loading-indicator.component';
import { StateMessageComponent } from '../../../../shared/components/state-message/state-message.component';
import {
  ActiveFiltersComponent,
  FilterChange,
} from '../../components/active-filters/active-filters.component';
import { CatalogMenuComponent } from '../../components/catalog-menu/catalog-menu.component';
import { FilterPanelComponent } from '../../components/filter-panel/filter-panel.component';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { ProductCardSkeletonComponent } from '../../components/product-card-skeleton/product-card-skeleton.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { PRODUCT_SORT_LABELS } from '../../config/product-sort';
import {
  FILTER_KEYS,
  FilterSelection,
  NO_FILTERS,
  ProductFilters,
  countFilters,
  keepKnownFilters,
} from '../../models/product-filters.model';
import {
  DEFAULT_SORT,
  PAGE_SIZE,
  PRODUCT_SORTS,
  ProductListQuery,
} from '../../models/product-list.model';
import {
  PRODUCT_CATEGORIES,
  PRODUCT_STATUSES,
  Product,
  ProductCategory,
  ProductStatus,
} from '../../models/product.model';
import { ProductContactService } from '../../services/product-contact.service';
import { ProductApi } from '../../services/product.api';
import {
  QueryParam,
  toKnownValues,
  toPage,
  toPriceRange,
  toSingleValue,
  toValues,
} from './query-param';

/** Cards of the first row on the widest screen. */
const PRIORITY_IMAGES = 4;

@Component({
  selector: 'app-product-list-page',
  imports: [
    ActiveFiltersComponent,
    CatalogMenuComponent,
    DrawerComponent,
    FilterPanelComponent,
    LoadingIndicatorComponent,
    LucideChevronDown,
    LucideLayoutGrid,
    LucideSearchX,
    LucideSlidersHorizontal,
    LucideTriangleAlert,
    LucideX,
    PaginationComponent,
    ProductCardComponent,
    ProductCardSkeletonComponent,
    StateMessageComponent,
    TranslocoPipe,
  ],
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
  readonly price = input<readonly string[], QueryParam>([], { transform: toPriceRange });
  readonly sort = input<string, QueryParam>('', { transform: toSingleValue });
  readonly page = input(1, { transform: toPage });

  private readonly productApi = inject(ProductApi);
  protected readonly contact = inject(ProductContactService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  /** As in the URL. The API ignores values that do not exist. */
  private readonly requestedFilters = computed<ProductFilters>(() => ({
    q: this.q(),
    category: this.category(),
    brand: this.brand(),
    series: this.series(),
    grade: this.grade(),
    status: this.status(),
    price: this.price(),
  }));
  protected readonly currentSort = computed(
    () => PRODUCT_SORTS.find((sort) => sort === this.sort()) ?? DEFAULT_SORT,
  );
  protected readonly sortOptions = PRODUCT_SORTS.map((value) => ({
    value,
    labelKey: PRODUCT_SORT_LABELS[value],
  }));

  // The ids carry the server's data over to the browser, so hydration keeps it.
  protected readonly products = rxResource({
    id: 'product-list',
    params: (): ProductListQuery => ({
      ...this.requestedFilters(),
      sort: this.currentSort(),
      page: this.page(),
    }),
    stream: ({ params }) => this.productApi.getProducts(params),
  });
  private readonly filterOptionsResource = rxResource({
    id: 'product-filter-options',
    stream: () => this.productApi.getFilterOptions(),
  });
  protected readonly filterOptions = computed(() =>
    this.filterOptionsResource.hasValue() ? this.filterOptionsResource.value() : undefined,
  );

  /** What the page shows as selected: only values that exist. */
  protected readonly filters = computed(() => {
    const options = this.filterOptions();
    return options ? keepKnownFilters(this.requestedFilters(), options) : this.requestedFilters();
  });
  protected readonly filterCount = computed(() => countFilters(this.filters()));

  /** Keeps the previous products on screen while the next ones load. */
  protected readonly result = linkedSignal<
    PagedResult<Product> | undefined,
    PagedResult<Product> | undefined
  >({
    source: () => (this.products.hasValue() ? this.products.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });
  protected readonly pageCount = computed(() => {
    const result = this.result();
    return result ? Math.ceil(result.totalCount / result.pageSize) : 0;
  });

  protected readonly skeletons = Array.from({ length: PAGE_SIZE }, (_, index) => index);
  protected readonly priorityImages = PRIORITY_IMAGES;

  protected changeFilter({ key, values }: FilterChange): void {
    this.updateQuery({ [key]: values.length > 0 ? values : null });
  }

  protected applyFilters(selection: FilterSelection): void {
    this.updateQuery(
      Object.fromEntries(
        FILTER_KEYS.map((key) => [key, selection[key].length > 0 ? selection[key] : null]),
      ),
    );
  }

  protected clearFilters(): void {
    this.applyFilters(NO_FILTERS);
  }

  protected clearSearch(): void {
    this.updateQuery({ q: null });
  }

  protected showAll(): void {
    void this.router.navigate(['/products']);
  }

  protected changeSort(sort: string): void {
    this.updateQuery({ sort: sort === DEFAULT_SORT ? null : sort });
  }

  /** Every change goes back to the first page and keeps the scroll position. */
  private updateQuery(changes: Params): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { ...changes, page: null },
      queryParamsHandling: 'merge',
      scroll: 'manual',
    });
  }
}
