import { Component } from '@angular/core';

import { SkeletonComponent } from '../../../../shared/components/skeleton/skeleton.component';

/** Same size and layout as ProductCardComponent. */
@Component({
  selector: 'app-product-card-skeleton',
  imports: [SkeletonComponent],
  templateUrl: './product-card-skeleton.component.html',
  styleUrl: './product-card-skeleton.component.scss',
  host: { 'aria-hidden': 'true' },
})
export class ProductCardSkeletonComponent {}
