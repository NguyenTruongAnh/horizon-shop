import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-contact-page',
  imports: [TranslocoPipe],
  templateUrl: './contact-page.component.html',
})
export class ContactPageComponent {}
