import { Clipboard } from '@angular/cdk/clipboard';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, DOCUMENT, inject, signal } from '@angular/core';
import {
  LucideCopy,
  LucideMessageCircle,
  LucidePhone,
  LucideThumbsUp,
  LucideX,
} from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { CONTACT } from '../../config/contact.config';

export interface ContactDialogData {
  productName: string;
  /** Path of the product page: /products/hg-gundam-exia. */
  productPath: string;
}

/** Ways to buy a product. The CDK traps focus, closes on Esc and returns focus. */
@Component({
  selector: 'app-contact-dialog',
  imports: [LucideCopy, LucideMessageCircle, LucidePhone, LucideThumbsUp, LucideX, TranslocoPipe],
  templateUrl: './contact-dialog.component.html',
  styleUrl: './contact-dialog.component.scss',
})
export class ContactDialogComponent {
  static readonly headingId = 'contact-dialog-heading';

  protected readonly headingId = ContactDialogComponent.headingId;
  protected readonly contact = CONTACT;
  protected readonly data = inject<ContactDialogData>(DIALOG_DATA);
  protected readonly copyState = signal<'idle' | 'copied' | 'failed'>('idle');

  private readonly dialogRef = inject(DialogRef);
  private readonly clipboard = inject(Clipboard);
  private readonly origin = inject(DOCUMENT).location.origin;

  protected copyLink(): void {
    const isCopied = this.clipboard.copy(this.origin + this.data.productPath);
    this.copyState.set(isCopied ? 'copied' : 'failed');
  }

  protected close(): void {
    this.dialogRef.close();
  }
}
