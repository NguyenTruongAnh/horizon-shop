import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-product-list-page',
  imports: [TranslocoPipe],
  templateUrl: './product-list-page.component.html',
})
export class ProductListPageComponent {}
