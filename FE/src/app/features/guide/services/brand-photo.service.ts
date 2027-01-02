import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ProductApi } from '../../product/public-api';
import { BrandPhoto } from '../models/brand-photo.model';

@Injectable({ providedIn: 'root' })
export class BrandPhotoService {
  private readonly productApi = inject(ProductApi);

  /** The newest product of the brand. Null when there is none, or when it has no photo. */
  loadPhoto(brandSlug: string): Observable<BrandPhoto | null> {
    return this.productApi.getNewestProductOfBrand(brandSlug).pipe(
      map((product) => {
        const cover = product?.images[0];
        return product && cover
          ? { imageUrl: cover.url, productName: product.name, productSlug: product.slug }
          : null;
      }),
    );
  }
}
