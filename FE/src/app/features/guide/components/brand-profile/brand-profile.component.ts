import { NgOptimizedImage } from '@angular/common';
import { Component, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { ProductImageComponent } from '../../../../shared/components/product-image/product-image.component';
import { Brand, KIND_DRAWINGS } from '../../config/brands';
import { BrandPhoto } from '../../models/brand-photo.model';

/** What the chosen brand makes, beside a photo of its newest product. */
@Component({
  selector: 'app-brand-profile',
  imports: [NgOptimizedImage, ProductImageComponent, RouterLink, TranslocoPipe],
  templateUrl: './brand-profile.component.html',
  styleUrl: './brand-profile.component.scss',
})
export class BrandProfileComponent {
  readonly brands = input.required<readonly Brand[]>();
  readonly selected = input.required<Brand>();
  /** Undefined while loading. Null: there is none, so a drawing takes its place. */
  readonly photo = input.required<BrandPhoto | null | undefined>();

  protected readonly kindDrawings = KIND_DRAWINGS;
  /** The photo to show: none when the image could not load. */
  protected readonly shownPhoto = linkedSignal(() => this.photo());
}
