import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { BrandShelfComponent } from '../../components/brand-shelf/brand-shelf.component';
import { OTHER_BRANDS } from '../../config/brands';

/** Introduces the manufacturers. */
@Component({
  selector: 'app-brands-page',
  imports: [BrandShelfComponent, RouterLink, TranslocoPipe],
  templateUrl: './brands-page.component.html',
  styleUrl: './brands-page.component.scss',
})
export class BrandsPageComponent {
  protected readonly otherBrands = OTHER_BRANDS;
}
