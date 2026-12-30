import { NgOptimizedImage } from '@angular/common';
import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  untracked,
} from '@angular/core';
import { LucideImageOff } from '@lucide/angular';

/** A 4:5 frame that the image always fills, with a fallback when it cannot load. */
@Component({
  selector: 'app-product-image',
  imports: [LucideImageOff, NgOptimizedImage],
  templateUrl: './product-image.component.html',
  styleUrl: './product-image.component.scss',
})
export class ProductImageComponent {
  readonly src = input.required<string>();
  readonly alt = input.required<string>();
  /** The width it is shown at, as in the sizes attribute of an image. */
  readonly sizes = input.required<string>();
  readonly priority = input(false);
  /** The image could not load. */
  readonly broken = output<void>();

  /** NgOptimizedImage cannot change after creation: a new src creates a new image. */
  protected readonly image = computed(() => ({
    src: this.src(),
    priority: untracked(this.priority),
  }));
  protected readonly isBroken = linkedSignal(() => !this.src());

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    // The error event of a server-rendered image can fire before hydration.
    afterNextRender(() => {
      const image = host.querySelector('img');
      if (image?.complete && image.naturalWidth === 0 && image.currentSrc) {
        this.markBroken();
      }
    });
  }

  protected markBroken(): void {
    this.isBroken.set(true);
    this.broken.emit();
  }
}
