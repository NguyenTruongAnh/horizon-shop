import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';

import { ProductImageComponent } from '../../../../shared/components/product-image/product-image.component';
import { Brand, KIND_DRAWINGS } from '../../config/brands';
import { BrandPhoto } from '../../models/brand-photo.model';

/** A frame with the product photo of a brand, or a drawing of the kind it makes. */
@Component({
  selector: 'app-brand-photo',
  imports: [NgOptimizedImage, ProductImageComponent],
  templateUrl: './brand-photo.component.html',
  styleUrl: './brand-photo.component.scss',
})
export class BrandPhotoComponent {
  readonly brand = input.required<Brand>();
  /** Undefined while loading. Null: there is none, so a drawing takes its place. */
  readonly photo = input.required<BrandPhoto | null | undefined>();
  /** The width it is shown at, as in the sizes attribute of an image. */
  readonly sizes = input.required<string>();

  protected readonly drawingUrl = computed(() => KIND_DRAWINGS[this.brand().kindKey]);
  /** The photo to show: none when the image could not load. */
  protected readonly shownPhoto = linkedSignal(() => this.photo());
}
