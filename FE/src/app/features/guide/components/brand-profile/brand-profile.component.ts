import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { Brand } from '../../config/brands';
import { BrandPhoto } from '../../models/brand-photo.model';
import { BrandPhotoComponent } from '../brand-photo/brand-photo.component';

/** What a brand makes, with a photo of its newest product. */
@Component({
  selector: 'app-brand-profile',
  imports: [BrandPhotoComponent, RouterLink, TranslocoPipe],
  templateUrl: './brand-profile.component.html',
  styleUrl: './brand-profile.component.scss',
})
export class BrandProfileComponent {
  readonly brand = input.required<Brand>();
  /** Undefined while loading, null when there is none. */
  readonly photo = input.required<BrandPhoto | null | undefined>();
}
