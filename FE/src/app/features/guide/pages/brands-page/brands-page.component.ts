import { NgOptimizedImage } from '@angular/common';
import { Component, afterNextRender, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { TranslocoPipe } from '@jsverse/transloco';

import { BrandListComponent } from '../../components/brand-list/brand-list.component';
import { GuideSwitchComponent } from '../../components/guide-switch/guide-switch.component';
import { BRANDS, OTHER_BRANDS } from '../../config/brands';
import { BrandPhotoService } from '../../services/brand-photo.service';

/** Introduces the manufacturers. */
@Component({
  selector: 'app-brands-page',
  imports: [BrandListComponent, GuideSwitchComponent, NgOptimizedImage, TranslocoPipe],
  templateUrl: './brands-page.component.html',
  styleUrl: './brands-page.component.scss',
})
export class BrandsPageComponent {
  private readonly brandPhotos = inject(BrandPhotoService);

  protected readonly brands = BRANDS;
  protected readonly otherBrands = OTHER_BRANDS;

  /** The page is prerendered: products are loaded in the browser, so they are never outdated. */
  private readonly isInBrowser = signal(false);
  private readonly photosResource = rxResource({
    params: () => (this.isInBrowser() ? BRANDS.map((brand) => brand.slug) : undefined),
    stream: ({ params: brandSlugs }) => this.brandPhotos.loadPhotos(brandSlugs),
  });
  /** Undefined while loading. */
  protected readonly photos = this.photosResource.value.asReadonly();

  constructor() {
    afterNextRender(() => this.isInBrowser.set(true));
  }
}
