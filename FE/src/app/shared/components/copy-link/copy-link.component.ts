import { Clipboard } from '@angular/cdk/clipboard';
import { Component, DOCUMENT, inject, input, signal } from '@angular/core';
import { LucideCopy } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

/** Copies the full address of a page and says whether it worked. */
@Component({
  selector: 'app-copy-link',
  imports: [LucideCopy, TranslocoPipe],
  templateUrl: './copy-link.component.html',
  styleUrl: './copy-link.component.scss',
})
export class CopyLinkComponent {
  /** Path of the page: /products/hg-gundam-exia. */
  readonly path = input.required<string>();

  protected readonly state = signal<'idle' | 'copied' | 'failed'>('idle');

  private readonly clipboard = inject(Clipboard);
  private readonly document = inject(DOCUMENT);

  protected copy(): void {
    const isCopied = this.clipboard.copy(this.document.location.origin + this.path());
    this.state.set(isCopied ? 'copied' : 'failed');
  }
}
