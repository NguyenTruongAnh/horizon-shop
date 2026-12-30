import { Component, computed, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { KIT_PARTS, RUNNER_PATH } from '../../config/kit-parts';

const PARTS_PER_CLICK = 3;

/** A robot that starts as loose parts and is built by pressing the button. */
@Component({
  selector: 'app-kit-demo',
  imports: [TranslocoPipe],
  templateUrl: './kit-demo.component.html',
  styleUrl: './kit-demo.component.scss',
})
export class KitDemoComponent {
  protected readonly parts = KIT_PARTS;
  protected readonly runnerPath = RUNNER_PATH;
  protected readonly builtCount = signal(0);
  protected readonly remainingCount = computed(() => KIT_PARTS.length - this.builtCount());

  protected build(): void {
    this.builtCount.update((count) =>
      count === KIT_PARTS.length ? 0 : Math.min(count + PARTS_PER_CLICK, KIT_PARTS.length),
    );
  }
}
