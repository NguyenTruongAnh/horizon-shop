import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { PRODUCT_TYPES } from '../../config/product-types';
import { FigureDemoComponent } from '../figure-demo/figure-demo.component';
import { KitDemoComponent } from '../kit-demo/kit-demo.component';
import { PoseDemoComponent } from '../pose-demo/pose-demo.component';

/** What comes out of the box of a model kit, a figure and an action figure, to try out. */
@Component({
  selector: 'app-type-comparison',
  imports: [
    FigureDemoComponent,
    KitDemoComponent,
    NgTemplateOutlet,
    PoseDemoComponent,
    RouterLink,
    TranslocoPipe,
  ],
  templateUrl: './type-comparison.component.html',
  styleUrl: './type-comparison.component.scss',
})
export class TypeComparisonComponent {
  protected readonly types = PRODUCT_TYPES;
}
