import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject } from '@angular/core';
import { LucideMessageCircle, LucidePhone, LucideX } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { CopyLinkComponent } from '../../../../shared/components/copy-link/copy-link.component';
import { FacebookIconComponent } from '../../../../shared/components/facebook-icon/facebook-icon.component';
import { ProductImageComponent } from '../../../../shared/components/product-image/product-image.component';
import { CONTACT } from '../../../../core/config/contact.config';

export interface ContactDialogData {
  headingKey: string;
  statusKey: string;
  /** Colors of the status label: see styles/_status-frame.scss. */
  statusModifier: string;
  productName: string;
  /** Path of the product page: /products/hg-gundam-exia. */
  productPath: string;
  /** Empty when the product has no image. */
  imageUrl: string;
  /** Formatted for the current language. */
  price: string;
}

/** Ways to buy a product. The CDK traps focus, closes on Esc and returns focus. */
@Component({
  selector: 'app-contact-dialog',
  imports: [
    CopyLinkComponent,
    FacebookIconComponent,
    LucideMessageCircle,
    LucidePhone,
    LucideX,
    ProductImageComponent,
    TranslocoPipe,
  ],
  templateUrl: './contact-dialog.component.html',
  styleUrl: './contact-dialog.component.scss',
})
export class ContactDialogComponent {
  static readonly headingId = 'contact-dialog-heading';

  protected readonly headingId = ContactDialogComponent.headingId;
  protected readonly contact = CONTACT;
  protected readonly data = inject<ContactDialogData>(DIALOG_DATA);

  private readonly dialogRef = inject(DialogRef);

  protected close(): void {
    this.dialogRef.close();
  }
}
