import { Component, afterNextRender, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { ProductImageComponent } from '../../../../shared/components/product-image/product-image.component';
import { ProductApi } from '../../../product/public-api';
import { BRANDS } from '../../config/brands';

const BRANDS_PER_SHELF = 4;

/** Boxes on a shelf, one per brand. The chosen one turns its front, with a product of the brand. */
@Component({
  selector: 'app-brand-shelf',
  imports: [ProductImageComponent, RouterLink, TranslocoPipe],
  templateUrl: './brand-shelf.component.html',
  styleUrl: './brand-shelf.component.scss',
})
export class BrandShelfComponent {
  private readonly productApi = inject(ProductApi);

  protected readonly brands = BRANDS;
  protected readonly shelves = [BRANDS.slice(0, BRANDS_PER_SHELF), BRANDS.slice(BRANDS_PER_SHELF)];
  protected readonly selected = signal(BRANDS[0]);

  /** The page is prerendered: products are loaded in the browser, so they are never outdated. */
  private readonly isInBrowser = signal(false);
  private readonly productResource = rxResource({
    params: () => (this.isInBrowser() ? this.selected().slug : undefined),
    stream: ({ params: slug }) => this.productApi.getNewestProductOfBrand(slug),
  });
  /** Empty while loading, after an error or without a photo: the box stays plain. */
  protected readonly imageUrl = computed(() =>
    this.productResource.hasValue() ? (this.productResource.value()?.images[0]?.url ?? '') : '',
  );
  protected readonly isImageBroken = linkedSignal({
    source: this.imageUrl,
    computation: () => false,
  });

  constructor() {
    afterNextRender(() => this.isInBrowser.set(true));
  }
}
