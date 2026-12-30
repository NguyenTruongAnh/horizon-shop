import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { LoadingIndicatorComponent } from '../../../../shared/components/loading-indicator/loading-indicator.component';
import { SkeletonComponent } from '../../../../shared/components/skeleton/skeleton.component';

/** Takes the place of the product detail page while it loads. */
@Component({
  selector: 'app-product-detail-skeleton',
  imports: [LoadingIndicatorComponent, SkeletonComponent, TranslocoPipe],
  templateUrl: './product-detail-skeleton.component.html',
  styleUrl: './product-detail-skeleton.component.scss',
})
export class ProductDetailSkeletonComponent {}
