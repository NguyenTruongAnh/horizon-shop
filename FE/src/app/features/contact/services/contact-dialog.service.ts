import { Dialog } from '@angular/cdk/dialog';
import { Injectable, inject } from '@angular/core';

import {
  ContactDialogComponent,
  ContactDialogData,
} from '../components/contact-dialog/contact-dialog.component';

@Injectable({ providedIn: 'root' })
export class ContactDialogService {
  private readonly dialog = inject(Dialog);

  open(data: ContactDialogData): void {
    this.dialog.open(ContactDialogComponent, {
      data,
      ariaLabelledBy: ContactDialogComponent.headingId,
      width: 'min(420px, calc(100vw - 32px))',
      maxHeight: 'calc(100dvh - 32px)',
    });
  }
}
