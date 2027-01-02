import { Component, input, model } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { Brand } from '../../config/brands';

/** The names of the brands, to choose one. Looks like the catalog menu of the product page. */
@Component({
  selector: 'app-brand-picker',
  imports: [TranslocoPipe],
  templateUrl: './brand-picker.component.html',
  styleUrl: './brand-picker.component.scss',
})
export class BrandPickerComponent {
  readonly brands = input.required<readonly Brand[]>();
  readonly selected = model.required<Brand>();
}
