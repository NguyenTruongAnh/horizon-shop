import { Component, input } from '@angular/core';

/** Empty or error state. Project an icon with [icon] and the actions as content. */
@Component({
  selector: 'app-state-message',
  templateUrl: './state-message.component.html',
  styleUrl: './state-message.component.scss',
})
export class StateMessageComponent {
  readonly heading = input.required<string>();
  readonly message = input<string>();
}
