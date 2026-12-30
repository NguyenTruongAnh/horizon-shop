import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { ARMS, LEGS, Limb, LimbAngles, POSES } from '../../config/poses';

/** An action figure whose joints turn to a new pose with every press. */
@Component({
  selector: 'app-pose-demo',
  imports: [NgTemplateOutlet, TranslocoPipe],
  templateUrl: './pose-demo.component.html',
  styleUrl: './pose-demo.component.scss',
})
export class PoseDemoComponent {
  protected readonly legs = LEGS;
  protected readonly arms = ARMS;
  private readonly poseIndex = signal(0);
  protected readonly pose = computed(() => POSES[this.poseIndex()]);

  protected anglesOf(limb: Limb): LimbAngles {
    return this.pose()[limb.id];
  }

  protected changePose(): void {
    this.poseIndex.update((index) => (index + 1) % POSES.length);
  }
}
