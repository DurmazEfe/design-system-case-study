import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'ds-card',
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  // Scope styles to ds-card so they can size consumer-projected images.
  encapsulation: ViewEncapsulation.None,
})
export class CardComponent {}
