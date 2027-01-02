import {
  Component,
  DestroyRef,
  Injector,
  afterNextRender,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LucideChevronDown } from '@lucide/angular';

import { Brand } from '../../config/brands';
import { BrandPhotos } from '../../models/brand-photo.model';
import { BrandPhotoComponent } from '../brand-photo/brand-photo.component';
import { BrandProfileComponent } from '../brand-profile/brand-profile.component';

/** The same as $desktop in the styles. */
const DESKTOP_QUERY = '(min-width: 1024px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * The brands by name. On a phone or tablet a brand opens below its own name, and all are closed
 * at first. On a desktop the names are a menu beside the chosen brand, so one is always open.
 */
@Component({
  selector: 'app-brand-list',
  imports: [BrandPhotoComponent, BrandProfileComponent, LucideChevronDown, TranslocoPipe],
  templateUrl: './brand-list.component.html',
  styleUrl: './brand-list.component.scss',
  host: { '[style.--brand-count]': 'brands().length' },
})
export class BrandListComponent {
  private readonly injector = inject(Injector);

  readonly brands = input.required<readonly Brand[]>();
  /** By slug. Undefined while loading. */
  readonly photos = input.required<BrandPhotos | undefined>();

  protected readonly selected = linkedSignal(() => this.brands()[0]);
  private readonly isOpen = signal(false);
  private readonly isDesktop = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const query = window.matchMedia(DESKTOP_QUERY);
      const update = () => this.isDesktop.set(query.matches);
      update();
      query.addEventListener('change', update);
      destroyRef.onDestroy(() => query.removeEventListener('change', update));
    });
  }

  protected isExpanded(brand: Brand): boolean {
    return brand === this.selected() && (this.isDesktop() || this.isOpen());
  }

  protected choose(brand: Brand, heading: HTMLElement): void {
    if (this.isDesktop()) {
      this.selected.set(brand);
      return;
    }
    if (this.isExpanded(brand)) {
      this.isOpen.set(false);
      return;
    }
    const previousTop = heading.getBoundingClientRect().top;
    this.selected.set(brand);
    this.isOpen.set(true);
    afterNextRender(
      {
        mixedReadWrite: () => {
          // A brand that closed above moved the name away from the finger: put it back first.
          const moved = heading.getBoundingClientRect().top - previousTop;
          window.scrollBy({ top: moved, behavior: 'instant' });
          // Then bring it to the top, so what opened is in view.
          const isMotionReduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
          heading.scrollIntoView({ block: 'start', behavior: isMotionReduced ? 'auto' : 'smooth' });
        },
      },
      { injector: this.injector },
    );
  }
}
