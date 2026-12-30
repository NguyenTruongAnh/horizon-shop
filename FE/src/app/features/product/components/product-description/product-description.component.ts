import { Component, ViewEncapsulation, computed, input, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { renderMarkdown } from './render-markdown';

/** A Markdown text. A long one is folded, but stays in the HTML for search engines. */
@Component({
  selector: 'app-product-description',
  imports: [TranslocoPipe],
  templateUrl: './product-description.component.html',
  styleUrl: './product-description.component.scss',
  // Styles the HTML made from Markdown, which has no component attributes.
  encapsulation: ViewEncapsulation.None,
})
export class ProductDescriptionComponent {
  readonly markdown = input.required<string>();

  protected readonly content = computed(() => renderMarkdown(this.markdown()));
  protected readonly isExpanded = signal(false);

  protected toggle(): void {
    this.isExpanded.update((isExpanded) => !isExpanded);
  }
}
