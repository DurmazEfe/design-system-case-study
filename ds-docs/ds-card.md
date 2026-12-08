# `ds-card` consumer guide

Use `ds-card` to group a heading, body content, and supporting information or actions. Card controls the presentation and inherits the active Luma or Nova brand tokens. The consumer controls the content and its behavior.

## Add a Card

Import `CardComponent` in your standalone Angular component. This example assumes the consumer file is directly under `src/app` and the application has a `/stays/lakeside-cabin` route.

```ts
import { Component } from '@angular/core';
import { CardComponent } from './design-system/card/card.component';

@Component({
  selector: 'app-stay-summary',
  imports: [CardComponent],
  template: `
    <ds-card>
      <img
        dsCardImage
        src="assets/showcase/lakeside-cabin.jpg"
        alt="Wooden cabin beside a lake, surrounded by pine trees"
      />
      <h2 dsCardHeader>Lakeside cabin</h2>
      <p dsCardBody>A two-night stay with lake views and access to the west trail.</p>
      <a dsCardFooter href="/stays/lakeside-cabin">View stay details</a>
    </ds-card>
  `,
})
export class StaySummaryComponent {}
```

## Choose content for each slot

| Slot | Consumer provides |
| --- | --- |
| `dsCardHeader` | A heading or introductory content. Choose a heading level that fits the surrounding page. |
| `dsCardBody` | The main content, such as text, lists, or another component. |
| `dsCardFooter` | Supporting information or a native link or button with its behavior. |
| `dsCardImage` | An optional native `<img>` or `<picture>` displayed above the header content. |

Place one marked element per slot directly inside `ds-card`. If a region has several elements, wrap them and put the marker on the wrapper. Card lays out the slots in the order image, header, body, footer.

## Use an optional header image

Card sizes the image area to its full width with a 16:9 aspect ratio. It scales and center-crops the image without stretching it. Choose a source whose important details fit within that crop, and leave the crop and rendered dimensions to Card. Use `<picture dsCardImage>` with `<source>` elements and a fallback `<img>` when you need responsive sources.

Write useful alt text on the `<img>` when the image conveys information. Use `alt=""` when the image is decorative. You can also set native loading behavior on the image.

## Compose Card with an Alert

Import `AlertComponent` alongside `CardComponent` in the consumer, then project the Alert into the body. The Alert retains its own variant, action, and dismissal API. If you remove a dismissible Alert, move focus to a control that remains available. [Alert consumer guide](ds-alert.md)

```html
<ds-card>
  <img dsCardImage src="assets/showcase/lakeside-cabin.jpg" alt="" />
  <h2 dsCardHeader>Lakeside weekend</h2>
  <div dsCardBody>
    <p>Your two-night stay includes self check-in from 3 pm.</p>
    <ds-alert variant="info" title="Use the west trail">
      <span dsAlertBody>Follow the west trail from the main parking area to the cabin.</span>
    </ds-alert>
  </div>
  <p dsCardFooter>Pack a flashlight if you plan to arrive after dark.</p>
</ds-card>
```

Run `npm start` and choose **Card** in the showcase navigation. Use the brand picker to compare Luma and Nova, then try dismissing and reopening the trail notice in the narrow Card. [Showcase template](../src/app/showcase/showcase.component.html)
