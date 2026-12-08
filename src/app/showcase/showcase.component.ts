import { Component, signal } from '@angular/core';
import { AlertComponent, type AlertVariant } from '../design-system/alert/alert.component';
import { CardComponent } from '../design-system/card/card.component';

const PREVIEW_OPTIONS = [
  { key: 'title', label: 'Title' },
  { key: 'body', label: 'Body' },
  { key: 'icon', label: 'Icon' },
  { key: 'action', label: 'Action' },
  { key: 'dismiss', label: 'Dismiss' },
] as const;

type PreviewOption = (typeof PREVIEW_OPTIONS)[number]['key'];

@Component({
  selector: 'app-showcase',
  imports: [AlertComponent, CardComponent],
  templateUrl: './showcase.component.html',
  styleUrl: './showcase.component.scss',
})
export class ShowcaseComponent {
  protected readonly previewControls = PREVIEW_OPTIONS;
  protected readonly previewOptions = signal<Record<PreviewOption, boolean>>({
    title: true,
    body: true,
    icon: true,
    action: true,
    dismiss: true,
  });
  protected readonly previewLayouts = [
    { id: 'wide', label: 'Available width' },
    { id: 'compact', label: 'Narrow container' },
  ];
  protected readonly previewVariants: ReadonlyArray<{
    variant: AlertVariant;
    title: string;
    body: string;
  }> = [
    {
      variant: 'info',
      title: 'New verification method available',
      body: 'You can now use a passkey to verify your account when you sign in.',
    },
    {
      variant: 'success',
      title: 'Payment method updated',
      body: 'Your new payment method will be used for future purchases.',
    },
    {
      variant: 'warning',
      title: 'Payment method expiring',
      body: 'Your card ending in 4242 expires next month. Update it to avoid interruptions.',
    },
    {
      variant: 'error',
      title: 'We couldn’t save your changes',
      body: 'Check your connection and try again before leaving this page.',
    },
  ];
  protected readonly dismissedPreviews = signal<readonly string[]>([]);
  protected readonly showError = signal(true);
  protected readonly showTrailAlert = signal(true);
  protected readonly paymentStatus = signal(
    'Your new payment method will be used for future purchases.',
  );

  protected dismissError(returnFocus: HTMLButtonElement): void {
    this.showError.set(false);
    returnFocus.focus();
  }

  protected retryPayment(returnFocus: HTMLButtonElement): void {
    this.paymentStatus.set('Retry succeeded. Your payment method is up to date.');
    this.dismissError(returnFocus);
  }

  protected setPreviewOption(option: PreviewOption, enabled: boolean): void {
    this.previewOptions.update(options => ({ ...options, [option]: enabled }));
  }

  protected dismissPreview(id: string, restoreButton: HTMLButtonElement): void {
    this.dismissedPreviews.update(dismissed => [...dismissed, id]);
    restoreButton.focus();
  }

  protected dismissTrailAlert(returnFocus: HTMLButtonElement): void {
    this.showTrailAlert.set(false);
    returnFocus.focus();
  }
}
