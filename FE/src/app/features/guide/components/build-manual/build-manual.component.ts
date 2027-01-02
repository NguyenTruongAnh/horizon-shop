import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LucideCalendarClock, LucideSun } from '@lucide/angular';

import { BUILD_STEPS, OTHER_TERMS } from '../../config/terms';

/** Common words as a page of a building manual: one plastic part, from its runner to its decal. */
@Component({
  selector: 'app-build-manual',
  imports: [LucideCalendarClock, LucideSun, NgOptimizedImage, TranslocoPipe],
  templateUrl: './build-manual.component.html',
  styleUrl: './build-manual.component.scss',
})
export class BuildManualComponent {
  protected readonly steps = BUILD_STEPS;
  protected readonly otherTerms = OTHER_TERMS;
}
