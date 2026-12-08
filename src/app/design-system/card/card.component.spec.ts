import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CardComponent } from './card.component';

@Component({
  imports: [CardComponent],
  template: `
    <ds-card>
      @if (showDetails()) {
        <div dsCardFooter>
          <a href="/stays/lakeside-cabin">View stay details</a>
        </div>
      }
      <div dsCardBody>
        <p>A two-night stay with access to the lakeside trail.</p>
      </div>
      @if (showDetails()) {
        <div dsCardHeader><h2>Lakeside cabin</h2></div>
      }
    </ds-card>
  `,
})
class CardConsumer {
  readonly showDetails = signal(true);
}

describe('CardComponent', () => {
  it('projects header, body, and footer in reading order and preserves native content', () => {
    const fixture = TestBed.createComponent(CardConsumer);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const regions = element.querySelectorAll('[dsCardHeader], [dsCardBody], [dsCardFooter]');

    expect(regions).toHaveLength(3);
    expect(regions[0].matches('[dsCardHeader]')).toBe(true);
    expect(regions[0].querySelector('h2')?.textContent).toBe('Lakeside cabin');
    expect(regions[1].matches('[dsCardBody]')).toBe(true);
    expect(regions[1].querySelector('p')?.textContent).toContain('lakeside trail');
    expect(regions[2].matches('[dsCardFooter]')).toBe(true);
    expect(regions[2].querySelector('a')?.getAttribute('href')).toBe('/stays/lakeside-cabin');
  });

  it('keeps projected body content when the surrounding regions are removed', () => {
    const fixture = TestBed.createComponent(CardConsumer);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const body = element.querySelector('[dsCardBody]');

    fixture.componentInstance.showDetails.set(false);
    fixture.detectChanges();

    expect(body).toBeTruthy();
    expect(element.querySelector('[dsCardBody]')).toBe(body);
    expect(element.querySelector('[dsCardHeader], [dsCardFooter]')).toBeNull();
  });
});
