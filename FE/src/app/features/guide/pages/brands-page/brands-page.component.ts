import { NgOptimizedImage } from '@angular/common';
import { Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { TranslocoPipe } from '@jsverse/transloco';

import { BrandPickerComponent } from '../../components/brand-picker/brand-picker.component';
import { BrandProfileComponent } from '../../components/brand-profile/brand-profile.component';
import { GuideSwitchComponent } from '../../components/guide-switch/guide-switch.component';
import { BRANDS, OTHER_BRANDS } from '../../config/brands';
import { BrandPhotoService } from '../../services/brand-photo.service';

/** Introduces the manufacturers. */
@Component({
  selector: 'app-brands-page',
  imports: [
    BrandPickerComponent,
    BrandProfileComponent,
    GuideSwitchComponent,
    NgOptimizedImage,
    TranslocoPipe,
  ],
  templateUrl: './brands-page.component.html',
  styleUrl: './brands-page.component.scss',
})
export class BrandsPageComponent {
  private readonly brandPhotos = inject(BrandPhotoService);

  protected readonly brands = BRANDS;
  protected readonly otherBrands = OTHER_BRANDS;
  protected readonly selected = signal(BRANDS[0]);

  /** The page is prerendered: products are loaded in the browser, so they are never outdated. */
  private readonly isInBrowser = signal(false);
  private readonly photoResource = rxResource({
    params: () => (this.isInBrowser() ? this.selected().slug : undefined),
    stream: ({ params: brandSlug }) => this.brandPhotos.loadPhoto(brandSlug),
  });
  /** Undefined while loading, null without a photo or after an error. */
  protected readonly photo = computed(() => {
    if (this.photoResource.error()) {
      return null;
    }
    return this.photoResource.value();
  });

  constructor() {
    afterNextRender(() => this.isInBrowser.set(true));
  }
}
