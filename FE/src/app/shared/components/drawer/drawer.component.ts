import { Dialog, DialogRef } from '@angular/cdk/dialog';
import { createGlobalPositionStrategy } from '@angular/cdk/overlay';
import {
  Component,
  Injector,
  OnDestroy,
  TemplateRef,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { LucideX } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

/** Side panel. The CDK traps focus, closes on Esc and returns focus on close. */
@Component({
  selector: 'app-drawer',
  imports: [LucideX, TranslocoPipe],
  templateUrl: './drawer.component.html',
  styleUrl: './drawer.component.scss',
})
export class DrawerComponent implements OnDestroy {
  readonly heading = input.required<string>();

  private readonly dialog = inject(Dialog);
  private readonly injector = inject(Injector);
  private readonly panel = viewChild.required<TemplateRef<unknown>>('panel');
  private dialogRef?: DialogRef;

  open(): void {
    this.dialogRef = this.dialog.open(this.panel(), {
      ariaLabel: this.heading(),
      width: 'min(320px, 100vw)',
      height: '100dvh',
      positionStrategy: createGlobalPositionStrategy(this.injector).top('0').right('0'),
    });
  }

  close(): void {
    this.dialogRef?.close();
  }

  ngOnDestroy(): void {
    this.close();
  }
}
