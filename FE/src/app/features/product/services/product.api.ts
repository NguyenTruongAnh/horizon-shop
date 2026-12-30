import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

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

  getFilterOptions(): Observable<ProductFilterOptions> {
    return this.api.get('/products/filter-options');
  }
}
