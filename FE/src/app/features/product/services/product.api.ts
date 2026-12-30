import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, throwError } from 'rxjs';

import { ApiParams, ApiService } from '../../../core/api/api.service';
import { PagedResult } from '../../../core/api/paged-result.model';
import {
  DEFAULT_SORT,
  PAGE_SIZE,
  ProductFilterOptions,
  ProductListQuery,
} from '../models/product-list.model';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductApi {
  private readonly api = inject(ApiService);

  getProducts(query: ProductListQuery): Observable<PagedResult<Product>> {
    return this.api.get('/products', { ...query, pageSize: PAGE_SIZE });
  }

  getNewestProducts(count: number): Observable<readonly Product[]> {
    return this.getFirstProducts({ sort: DEFAULT_SORT, pageSize: count });
  }

  /** Newest first. */
  getFeaturedProducts(count: number): Observable<readonly Product[]> {
    return this.getFirstProducts({ featured: true, sort: DEFAULT_SORT, pageSize: count });
  }

  /** Null when the brand has no products. */
  getNewestProductOfBrand(brandSlug: string): Observable<Product | null> {
    return this.getFirstProducts({ brand: brandSlug, sort: DEFAULT_SORT, pageSize: 1 }).pipe(
      map((products) => products[0] ?? null),
    );
  }

  /** Null when no product has this slug. */
  getProduct(slug: string): Observable<Product | null> {
    return this.api
      .get<Product>(`/products/${encodeURIComponent(slug)}`)
      .pipe(
        catchError((error: unknown) => (isNotFound(error) ? of(null) : throwError(() => error))),
      );
  }

  getRelatedProducts(slug: string): Observable<readonly Product[]> {
    return this.api.get(`/products/${encodeURIComponent(slug)}/related`);
  }

  getFilterOptions(): Observable<ProductFilterOptions> {
    return this.api.get('/product-filters');
  }

  private getFirstProducts(params: ApiParams): Observable<readonly Product[]> {
    return this.api.get<PagedResult<Product>>('/products', params).pipe(map(({ items }) => items));
  }
}

function isNotFound(error: unknown): boolean {
  return error instanceof HttpErrorResponse && error.status === 404;
}
