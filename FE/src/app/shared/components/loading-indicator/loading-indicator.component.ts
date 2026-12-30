import { Component, input } from '@angular/core';

/**
 * A small runner whose parts fill in one by one. It shows up only when loading
 * takes over half a second. Decorative: announce the state in a role="status".
 */
@Component({
  selector: 'app-loading-indicator',
  templateUrl: './loading-indicator.component.html',
  styleUrl: './loading-indicator.component.scss',
  host: { 'aria-hidden': 'true' },
})
export class LoadingIndicatorComponent {
  readonly label = input.required<string>();
}
