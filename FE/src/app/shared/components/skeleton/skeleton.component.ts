import { Component } from '@angular/core';

/** Gray placeholder. The parent sets its size, equal to the real content. */
@Component({
  selector: 'app-skeleton',
  template: '',
  styleUrl: './skeleton.component.scss',
  host: { 'aria-hidden': 'true' },
})
export class SkeletonComponent {}
