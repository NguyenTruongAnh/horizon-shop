import { Component, RESPONSE_INIT, computed, effect, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { LucideChevronRight, LucideTriangleAlert } from '@lucide/angular';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { Observable, map } from 'rxjs';

import { NotFoundComponent } from '../../../../core/error/not-found/not-found.component';
import { PreferencesService } from '../../../../core/preferences/preferences.service';
import { PageMeta, PageMetaService } from '../../../../core/seo/page-meta.service';
import { CopyLinkComponent } from '../../../../shared/components/copy-link/copy-link.component';
import { StateMessageComponent } from '../../../../shared/components/state-message/state-message.component';
import { ProductDescriptionComponent } from '../../components/product-description/product-description.component';
import { ProductDetailSkeletonComponent } from '../../components/product-detail-skeleton/product-detail-skeleton.component';
import { ProductGalleryComponent } from '../../components/product-gallery/product-gallery.component';
import { ProductSpecsComponent } from '../../components/product-specs/product-specs.component';
import { RelatedProductsComponent } from '../../components/related-products/related-products.component';
import { PRODUCT_CATEGORY_LABELS } from '../../config/product-category';
import { PRODUCT_STATUS_CONFIG } from '../../config/product-status';
import { Product } from '../../models/product.model';
import { PricePipe, formatPrice } from '../../pipes/price.pipe';
import { ProductContactService } from '../../services/product-contact.service';
import { ProductApi } from '../../services/product.api';
import { toProductJsonLd } from './product-json-ld';

@Component({
  selector: 'app-product-detail-page',
  imports: [
    CopyLinkComponent,
    LucideChevronRight,
    LucideTriangleAlert,
    NotFoundComponent,
    PricePipe,
    ProductDescriptionComponent,
    ProductDetailSkeletonComponent,
    ProductGalleryComponent,
    ProductSpecsComponent,
    RelatedProductsComponent,
    RouterLink,
    StateMessageComponent,
    TranslocoPipe,
  ],
  templateUrl: './product-detail-page.component.html',
  styleUrl: './product-detail-page.component.scss',
})
export class ProductDetailPageComponent {
  /** Bound from the path by the router. */
  readonly slug = input.required<string>();

  protected readonly contact = inject(ProductContactService);
  protected readonly language = inject(PreferencesService).language;
  private readonly productApi = inject(ProductApi);
  private readonly pageMeta = inject(PageMetaService);
  private readonly transloco = inject(TranslocoService);
  /** Null in the browser. */
  private readonly responseInit = inject(RESPONSE_INIT, { optional: true });

  // The ids carry the server's data over to the browser, so hydration keeps it.
  protected readonly productResource = rxResource({
    id: 'product-detail',
    params: () => this.slug(),
    stream: ({ params }) => this.productApi.getProduct(params),
  });
  private readonly relatedResource = rxResource({
    id: 'product-related',
    params: () => this.slug(),
    stream: ({ params }) => this.productApi.getRelatedProducts(params),
  });

  /** Undefined while loading or after an error, null when it does not exist. */
  protected readonly product = computed(() =>
    this.productResource.hasValue() ? this.productResource.value() : undefined,
  );
  /** False again while a retry runs. */
  protected readonly hasFailed = computed(
    () => this.productResource.error() !== undefined && !this.productResource.isLoading(),
  );
  /** Optional content: an error only hides it. */
  protected readonly related = computed(() =>
    this.relatedResource.hasValue() ? this.relatedResource.value() : [],
  );
  protected readonly status = computed(() => {
    const product = this.product();
    return product ? PRODUCT_STATUS_CONFIG[product.status] : undefined;
  });
  protected readonly categoryLabels = PRODUCT_CATEGORY_LABELS;

  constructor() {
    effect((onCleanup) => {
      const product = this.product();
      if (product === undefined && !this.hasFailed()) {
        return;
      }
      if (product === null && this.responseInit) {
        this.responseInit.status = 404;
      }
      const meta$ = this.describePage(product);
      const subscription = meta$.subscribe((meta) => this.pageMeta.set(meta));
      onCleanup(() => subscription.unsubscribe());
    });
  }

  protected retry(): void {
    this.productResource.reload();
    this.relatedResource.reload();
  }

  private describePage(product: Product | null | undefined): Observable<PageMeta> {
    if (product) {
      return this.describe(product);
    }
    return this.describeProblem(
      product === null ? 'common.errors.notFoundTitle' : 'common.errors.loadFailed',
    );
  }

  private describe(product: Product): Observable<PageMeta> {
    const status = this.transloco.selectTranslate<string>(
      PRODUCT_STATUS_CONFIG[product.status].labelKey,
    );
    const price = formatPrice(product.price, this.language());
    return status.pipe(
      map((statusLabel) => ({
        title: product.name,
        description: this.transloco.translate('product.meta.detailDescription', {
          name: product.name,
          brand: product.brand.name,
          price,
          status: statusLabel,
        }),
        path: `/products/${product.slug}`,
        imageUrl: product.images[0]?.url,
        jsonLd: toProductJsonLd(product),
      })),
    );
  }

  /** For a page without a product: no canonical URL, so it is not indexed. */
  private describeProblem(titleKey: string): Observable<PageMeta> {
    return this.transloco.selectTranslate<string>(titleKey).pipe(map((title) => ({ title })));
  }
}
