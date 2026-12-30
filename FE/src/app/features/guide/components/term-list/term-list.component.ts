import { Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { Term } from '../../config/terms';

/** Names with a short explanation each. */
@Component({
  selector: 'app-term-list',
  imports: [TranslocoPipe],
  templateUrl: './term-list.component.html',
  styleUrl: './term-list.component.scss',
})
export class TermListComponent {
  readonly terms = input.required<readonly Term[]>();
}
