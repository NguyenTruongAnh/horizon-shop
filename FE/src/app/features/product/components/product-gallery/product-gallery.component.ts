import { Component, ElementRef, input, signal, viewChild } from '@angular/core';
import { LucideChevronLeft, LucideChevronRight, LucideZoomIn } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { ImageZoomComponent } from '../../../../shared/components/image-zoom/image-zoom.component';
import { ProductImageComponent } from '../../../../shared/components/product-image/product-image.component';
import { PRODUCT_STATUS_CONFIG } from '../../config/product-status';
import { Product } from '../../models/product.model';
import { ProductPlateComponent } from '../product-plate/product-plate.component';

/** The images of one product: swipe, use the arrows or pick a thumbnail; click to zoom. */
@Component({
  selector: 'app-product-gallery',
  imports: [
    ImageZoomComponent,
    LucideChevronLeft,
    LucideChevronRight,
    LucideZoomIn,
    ProductImageComponent,
    ProductPlateComponent,
    TranslocoPipe,
  ],
  templateUrl: './product-gallery.component.html',
  styleUrl: './product-gallery.component.scss',
})
export class ProductGalleryComponent {
  readonly product = input.required<Product>();

  protected readonly statuses = PRODUCT_STATUS_CONFIG;
  protected readonly currentIndex = signal(0);
  /** These cannot be zoomed. */
  protected readonly brokenUrls = signal<ReadonlySet<string>>(new Set());

  private readonly slides = viewChild<ElementRef<HTMLElement>>('slides');

  /**
   * The image the buttons are scrolling to. Until it arrives, scroll events say
   * where the animation is, not what was chosen.
   */
  private targetIndex?: number;

  protected markBroken(url: string): void {
    this.brokenUrls.update((urls) => new Set(urls).add(url));
  }

  protected show(index: number): void {
    const slides = this.slides()?.nativeElement;
    if (slides) {
      // Without a move there are no scroll events to wait for.
      this.targetIndex = findSlideIndex(slides) === index ? undefined : index;
      slides.scrollLeft = index * slides.clientWidth;
    }
    this.currentIndex.set(index);
  }

  /** To the next (1) or previous (-1) image, around the ends as in the zoom view. */
  protected move(step: 1 | -1): void {
    const count = this.product().images.length;
    this.show((this.currentIndex() + step + count) % count);
  }

  /** Marks the slide that fills most of the frame. */
  protected followScroll(slides: HTMLElement): void {
    const index = findSlideIndex(slides);
    if (this.targetIndex === undefined) {
      this.currentIndex.set(index);
    } else if (index === this.targetIndex) {
      this.stopWaiting();
    }
  }

  /** Also when the move stopped somewhere else, such as after a key press. */
  protected finishScroll(slides: HTMLElement): void {
    this.stopWaiting();
    this.followScroll(slides);
  }

  /** The visitor scrolls by hand from now on. */
  protected stopWaiting(): void {
    this.targetIndex = undefined;
  }
}

function findSlideIndex(slides: HTMLElement): number {
  return Math.round(slides.scrollLeft / slides.clientWidth);
}
