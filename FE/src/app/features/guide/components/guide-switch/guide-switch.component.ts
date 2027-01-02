import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

/** Goes back and forth between the guide and the manufacturers. At the same place on both pages. */
@Component({
  selector: 'app-guide-switch',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, TranslocoPipe],
  templateUrl: './guide-switch.component.html',
  styleUrl: './guide-switch.component.scss',
})
export class GuideSwitchComponent {
  protected readonly pages = [
    {
      path: '/guide',
      nameKey: 'guide.switch.guide',
      textKey: 'guide.switch.guideText',
      imageUrl: '/images/guide/switch-guide.svg',
    },
    {
      path: '/brands',
      nameKey: 'guide.switch.brands',
      textKey: 'guide.switch.brandsText',
      imageUrl: '/images/guide/switch-brands.svg',
    },
  ] as const;
}
