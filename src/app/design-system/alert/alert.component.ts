import { Component, ViewEncapsulation, input, output } from '@angular/core';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';
export type AlertAnnouncement = 'off' | 'polite' | 'assertive';

@Component({
  selector: 'ds-alert',
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
  // Scope styles to ds-alert so the projected native action can share them.
  encapsulation: ViewEncapsulation.None,
})
export class AlertComponent {
  readonly variant = input<AlertVariant>('info');
  readonly title = input<string | undefined>(undefined);
  readonly showIcon = input(true);
  readonly dismissible = input(false);
  readonly dismissLabel = input('Dismiss alert');
  readonly announcement = input<AlertAnnouncement>('off');

  readonly dismissed = output<void>();
}
