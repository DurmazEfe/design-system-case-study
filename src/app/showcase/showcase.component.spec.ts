import { TestBed } from '@angular/core/testing';
import { ShowcaseComponent } from './showcase.component';

describe('Card showcase', () => {
  it('dismisses and restores the nested Alert while retaining the Card and returning focus', () => {
    const fixture = TestBed.createComponent(ShowcaseComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const card = element.querySelector<HTMLElement>('ds-card.compact-card')!;
    const notice = card.querySelector<HTMLElement>('#trail-notice')!;
    const toggle = card.querySelector<HTMLButtonElement>('button[aria-controls="trail-notice"]')!;

    const dismiss = notice.querySelector<HTMLButtonElement>(
      'button[aria-label="Dismiss trail notice"]',
    )!;
    dismiss.focus();
    dismiss.click();
    fixture.detectChanges();

    expect(notice.querySelector('ds-alert')).toBeNull();
    expect(card.querySelector('[dsCardHeader]')?.textContent).toBe('Trail access');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(element.ownerDocument.activeElement).toBe(toggle);

    toggle.click();
    fixture.detectChanges();

    expect(notice.querySelector('ds-alert')).toBeTruthy();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
  });
});
