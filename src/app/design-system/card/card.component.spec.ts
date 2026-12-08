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
      @switch (image()) {
        @case ('img') {
          <img dsCardImage src="/images/cabin.jpg" width="2400" height="400" alt="Cabin by the lake" />
        }
        @case ('picture') {
          <picture dsCardImage>
            <source media="(min-width: 640px)" srcset="/images/cabin-wide.jpg" />
            <img src="/images/cabin.jpg" alt="" />
          </picture>
        }
      }
    </ds-card>
  `,
})
class CardConsumer {
  readonly showDetails = signal(true);
  readonly image = signal<'img' | 'picture' | undefined>(undefined);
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

  it('projects an optional native image above the header and preserves its alternative text', () => {
    const fixture = TestBed.createComponent(CardConsumer);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('img')).toBeNull();

    fixture.componentInstance.image.set('img');
    fixture.detectChanges();
    const header = element.querySelector('.ds-card__header');
    const regions = header?.querySelectorAll('[dsCardImage], [dsCardHeader]');

    expect(regions).toHaveLength(2);
    expect(regions?.[0].matches('img[dsCardImage]')).toBe(true);
    expect(regions?.[0].getAttribute('alt')).toBe('Cabin by the lake');
    expect(regions?.[1].matches('[dsCardHeader]')).toBe(true);

    fixture.componentInstance.image.set(undefined);
    fixture.detectChanges();

    expect(header?.querySelector('img')).toBeNull();
    expect(header?.querySelector('[dsCardHeader]')).toBe(regions?.[1]);
  });

  it('preserves the sources and decorative fallback image of a projected picture', () => {
    const fixture = TestBed.createComponent(CardConsumer);
    fixture.componentInstance.image.set('picture');
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const picture = element.querySelector('.ds-card__header picture[dsCardImage]');

    expect(picture?.querySelector('source')?.getAttribute('srcset')).toBe('/images/cabin-wide.jpg');
    expect(picture?.querySelector('img')?.getAttribute('alt')).toBe('');
  });
});
