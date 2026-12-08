import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AlertAnnouncement, AlertComponent } from './alert.component';

@Component({
  imports: [AlertComponent],
  template: `
    <ds-alert
      variant="warning"
      [showIcon]="false"
      [dismissible]="true"
      dismissLabel="Dismiss payment warning"
      [announcement]="announcement()"
      (dismissed)="dismissals = dismissals + 1"
    >
      <span dsAlertBody>Your card ending in <strong>{{ cardEnding() }}</strong> expires soon.</span>
      <button dsAlertAction type="button" (click)="actions = actions + 1">Update card</button>
    </ds-alert>
  `,
})
class AlertConsumer {
  readonly cardEnding = signal('4242');
  readonly announcement = signal<AlertAnnouncement>('polite');
  dismissals = 0;
  actions = 0;
}

describe('AlertComponent', () => {
  it('defaults to an info icon without a title, action, dismiss button, or live announcement', () => {
    const fixture = TestBed.createComponent(AlertComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('[data-variant]')?.getAttribute('data-variant')).toBe('info');
    expect(element.querySelector('.ds-alert__icon')?.getAttribute('aria-hidden')).toBe('true');
    expect(element.querySelector('.ds-alert__title')).toBeNull();
    expect(element.querySelector('[dsAlertAction], button, [aria-live]')).toBeNull();
  });

  it('preserves the starter title and switches the built-in icon with the variant', () => {
    const fixture = TestBed.createComponent(AlertComponent);
    fixture.componentRef.setInput('title', 'Changes saved');
    fixture.componentRef.setInput('variant', 'success');
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('.ds-alert__title')?.textContent).toBe('Changes saved');
    expect(element.querySelector('.ds-alert__icon')?.textContent?.trim()).toBe('✓');
  });

  it('keeps projected content in a persistent live region and controls outside it', () => {
    const fixture = TestBed.createComponent(AlertConsumer);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const region = element.querySelector<HTMLElement>('[aria-live]')!;

    expect(element.querySelector('.ds-alert__icon')).toBeNull();
    expect(region.getAttribute('aria-live')).toBe('polite');
    expect(region.getAttribute('aria-atomic')).toBe('true');
    expect(region.querySelector('strong')?.textContent).toBe('4242');
    expect(region.querySelector('button')).toBeNull();

    fixture.componentInstance.cardEnding.set('5555');
    fixture.detectChanges();

    expect(element.querySelector('[aria-live]')).toBe(region);
    expect(region.querySelector('strong')?.textContent).toBe('5555');

    fixture.componentInstance.announcement.set('assertive');
    fixture.detectChanges();

    expect(region.getAttribute('aria-live')).toBe('assertive');
    expect(element.querySelector('[data-variant]')?.getAttribute('data-variant')).toBe('warning');
  });

  it('preserves the native action and emits dismissal for the consumer to handle', () => {
    const fixture = TestBed.createComponent(AlertConsumer);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    element.querySelector<HTMLButtonElement>('button[dsAlertAction]')!.click();
    expect(fixture.componentInstance.actions).toBe(1);
    expect(fixture.componentInstance.dismissals).toBe(0);

    element.querySelector<HTMLButtonElement>('button[aria-label="Dismiss payment warning"]')!.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.dismissals).toBe(1);
    expect(element.querySelector('ds-alert')).toBeTruthy();
  });
});
