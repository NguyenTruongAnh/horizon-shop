import { NgOptimizedImage } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LucideRotateCw } from '@lucide/angular';

import { MACHINE_CAPSULES, OTHER_KINDS, OtherKind } from '../../config/other-kinds';

const DEGREES_PER_TURN = 180;

/** A capsule toy machine: every turn of the knob brings out another kind of product. */
@Component({
  selector: 'app-capsule-machine',
  imports: [LucideRotateCw, NgOptimizedImage, TranslocoPipe],
  templateUrl: './capsule-machine.component.html',
  styleUrl: './capsule-machine.component.scss',
})
export class CapsuleMachineComponent {
  protected readonly capsules = MACHINE_CAPSULES;
  protected readonly kinds = OTHER_KINDS;
  protected readonly selected = signal(OTHER_KINDS[0]);
  /** Kinds seen so far. The others are shown as silhouettes. */
  protected readonly openedKinds = signal<ReadonlySet<OtherKind>>(new Set([OTHER_KINDS[0]]));
  protected readonly hasOpenedAll = computed(() => this.openedKinds().size === OTHER_KINDS.length);
  private readonly turnCount = signal(0);
  protected readonly knobRotation = computed(
    () => `rotate(${this.turnCount() * DEGREES_PER_TURN}deg)`,
  );

  protected turnKnob(): void {
    this.turnCount.update((count) => count + 1);
    this.open(this.findNextKind());
  }

  protected open(kind: OtherKind): void {
    this.selected.set(kind);
    this.openedKinds.update((kinds) => new Set([...kinds, kind]));
  }

  /** A kind not seen yet; once all are seen, the one after the selected kind. */
  private findNextKind(): OtherKind {
    const unopenedKind = OTHER_KINDS.find((kind) => !this.openedKinds().has(kind));
    const nextIndex = (OTHER_KINDS.indexOf(this.selected()) + 1) % OTHER_KINDS.length;
    return unopenedKind ?? OTHER_KINDS[nextIndex];
  }
}
