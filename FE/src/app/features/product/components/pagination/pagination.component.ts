import { Component, computed, input } from '@angular/core';
import { Params, RouterLink } from '@angular/router';
import { LucideChevronLeft, LucideChevronRight } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { listPages } from './list-pages';

/** Links that change the page query param and keep the others. */
@Component({
  selector: 'app-pagination',
  imports: [LucideChevronLeft, LucideChevronRight, RouterLink, TranslocoPipe],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss',
})
export class PaginationComponent {
  readonly page = input.required<number>();
  readonly pageCount = input.required<number>();

  protected readonly pages = computed(() => listPages(this.page(), this.pageCount()));

  /** The first page has no param, so it keeps a single URL. */
  protected toParams(page: number): Params {
    return { page: page === 1 ? null : page };
  }
}
