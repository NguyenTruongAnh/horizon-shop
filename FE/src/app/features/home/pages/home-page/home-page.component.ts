import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { LucideTriangleAlert } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';
import { forkJoin, map } from 'rxjs';

import { LoadingIndicatorComponent } from '../../../../shared/components/loading-indicator/loading-indicator.component';
import { StateMessageComponent } from '../../../../shared/components/state-message/state-message.component';
import {
  ProductApi,
  ProductContactService,
  ProductGridComponent,
} from '../../../product/public-api';
import { HomeBannerComponent } from '../../components/home-banner/home-banner.component';

const PRODUCTS_PER_LIST = 6;
/** Enough to fill the list when all the newest products are featured too. */
const FEATURED_CANDIDATES = 2 * PRODUCTS_PER_LIST;

@Component({
  selector: 'app-home-page',
  imports: [
    HomeBannerComponent,
    LoadingIndicatorComponent,
    LucideTriangleAlert,
    ProductGridComponent,
    RouterLink,
    StateMessageComponent,
    TranslocoPipe,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  protected readonly contact = inject(ProductContactService);
  private readonly productApi = inject(ProductApi);

  /** Loaded together, so the page has one loading state and one retry. */
  protected readonly listsResource = rxResource({
    id: 'home-products',
    stream: () =>
      forkJoin({
        newest: this.productApi.getNewestProducts(PRODUCTS_PER_LIST),
        featured: this.productApi.getFeaturedProducts(FEATURED_CANDIDATES),
      }).pipe(
        map(({ newest, featured }) => ({
          newest,
          featured: withoutProducts(featured, newest).slice(0, PRODUCTS_PER_LIST),
        })),
      ),
  });

  /** Undefined while loading or after an error. */
  private readonly lists = computed(() =>
    this.listsResource.hasValue() ? this.listsResource.value() : undefined,
  );
  protected readonly sections = computed(() => {
    const lists = this.lists();
    return [
      {
        id: 'newest',
        headingKey: 'home.list.newest',
        textKey: 'home.list.newestText',
        products: lists?.newest,
      },
      {
        id: 'featured',
        headingKey: 'home.list.featured',
        textKey: 'home.list.featuredText',
        products: lists?.featured,
      },
    ].filter(({ products }) => products === undefined || products.length > 0);
  });
  /** False again while a retry runs. */
  protected readonly hasFailed = computed(
    () => this.listsResource.error() !== undefined && !this.listsResource.isLoading(),
  );
  protected readonly skeletonCount = PRODUCTS_PER_LIST;
}

function withoutProducts<T extends { id: string }>(
  products: readonly T[],
  excluded: readonly T[],
): readonly T[] {
  const ids = new Set(excluded.map(({ id }) => id));
  return products.filter(({ id }) => !ids.has(id));
}
