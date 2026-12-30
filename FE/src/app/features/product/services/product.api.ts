import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of, throwError } from 'rxjs';

import { ApiService } from '../../../core/api/api.service';
import { PagedResult } from '../../../core/api/paged-result.model';
import { PAGE_SIZE, ProductFilterOptions, ProductListQuery } from '../models/product-list.model';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductApi {
  private readonly api = inject(ApiService);

  getProducts(query: ProductListQuery): Observable<PagedResult<Product>> {
    return this.api.get('/products', { ...query, pageSize: PAGE_SIZE });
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
}

function isNotFound(error: unknown): boolean {
  return error instanceof HttpErrorResponse && error.status === 404;
}
