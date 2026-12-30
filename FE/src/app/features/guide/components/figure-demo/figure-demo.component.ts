import { NgOptimizedImage } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

const RESULT_KEYS = [
  'guide.demo.figure.start',
  'guide.demo.figure.first',
  'guide.demo.figure.second',
  'guide.demo.figure.last',
];

/** A figure that only shakes when asked to change its pose. */
@Component({
  selector: 'app-figure-demo',
  imports: [NgOptimizedImage, TranslocoPipe],
  templateUrl: './figure-demo.component.html',
  styleUrl: './figure-demo.component.scss',
})
export class FigureDemoComponent {
  protected readonly tryCount = signal(0);
  protected readonly resultKey = computed(
    () => RESULT_KEYS[Math.min(this.tryCount(), RESULT_KEYS.length - 1)],
  );

  protected tryPose(): void {
    this.tryCount.update((count) => count + 1);
  }
}
