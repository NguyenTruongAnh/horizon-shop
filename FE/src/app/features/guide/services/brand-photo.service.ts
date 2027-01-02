import { Injectable, inject } from '@angular/core';
import { Observable, catchError, forkJoin, map, of } from 'rxjs';

import { ProductApi } from '../../product/public-api';
import { BrandPhoto, BrandPhotos } from '../models/brand-photo.model';

@Injectable({ providedIn: 'root' })
export class BrandPhotoService {
  private readonly productApi = inject(ProductApi);

  loadPhotos(brandSlugs: readonly string[]): Observable<BrandPhotos> {
    return forkJoin(
      brandSlugs.map((slug) =>
        this.loadPhoto(slug).pipe(
          // One brand without an answer must not hide the photos of the others.
          catchError(() => of(null)),
          map((photo) => [slug, photo] as const),
        ),
      ),
    ).pipe(map((photos) => new Map(photos)));
  }

  /** The newest product of the brand. Null when there is none, or when it has no photo. */
  private loadPhoto(brandSlug: string): Observable<BrandPhoto | null> {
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
