import { Component, DestroyRef, ViewEncapsulation, inject, input, output } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import type PhotoSwipe from 'photoswipe';

export interface ZoomImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

const BACKDROP_OPACITY = 0.95;

/** Full screen, uncropped images. The only place that knows PhotoSwipe. */
@Component({
  selector: 'app-image-zoom',
  template: '',
  styleUrl: './image-zoom.component.scss',
  // PhotoSwipe adds its elements to the body.
  encapsulation: ViewEncapsulation.None,
})
export class ImageZoomComponent {
  readonly images = input.required<readonly ZoomImage[]>();
  readonly indexChange = output<number>();

  private readonly transloco = inject(TranslocoService);
  private viewer?: PhotoSwipe;
  private isOpening = false;
  private isDestroyed = false;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.isDestroyed = true;
      this.closeNow();
    });
  }

  /** Loads the library on first use. */
  async open(index: number): Promise<void> {
    if (this.viewer || this.isOpening) {
      return;
    }
    this.isOpening = true;
    try {
      const { default: PhotoSwipe } = await import('photoswipe');
      if (this.isDestroyed) {
        return;
      }
      this.viewer = new PhotoSwipe({
        index,
        bgOpacity: BACKDROP_OPACITY,
        dataSource: this.images().map(({ url, alt, width, height }) => ({
          src: url,
          alt,
          width,
          height,
        })),
        ...this.translateLabels(),
      });
      this.viewer.on('change', () => this.indexChange.emit(this.viewer?.currIndex ?? index));
      this.viewer.on('destroy', () => (this.viewer = undefined));
      this.viewer.init();
    } finally {
      this.isOpening = false;
    }
  }

  private closeNow(): void {
    const viewer = this.viewer;
    if (viewer?.opener.isOpening) {
      // PhotoSwipe ignores destroy() until its opening animation ends.
      viewer.on('openingAnimationEnd', () => viewer.destroy());
    } else {
      viewer?.destroy();
    }
  }

  private translateLabels() {
    const translate = (key: string) => this.transloco.translate(`common.imageViewer.${key}`);
    return {
      closeTitle: translate('close'),
      zoomTitle: translate('zoom'),
      arrowPrevTitle: translate('previous'),
      arrowNextTitle: translate('next'),
      errorMsg: translate('failed'),
    };
  }
}
