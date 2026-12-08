# `ds-alert` consumer guide

Use `ds-alert` for a short message about an update, a result, or a situation that needs attention. Choose a variant and write a message that conveys the meaning even when the icon is hidden.

## Add an Alert

Import `AlertComponent` in your standalone Angular component. This example assumes the consumer file is directly under `src/app` and the application has an `/account/billing` route.

```ts
import { Component } from '@angular/core';
import { AlertComponent } from './design-system/alert/alert.component';

@Component({
  selector: 'app-payment-settings',
  imports: [AlertComponent],
  template: `
    <ds-alert variant="warning" title="Payment method expiring">
      <span dsAlertBody>Your card ending in <strong>4242</strong> expires next month.</span>
      <a dsAlertAction href="/account/billing">Update payment method</a>
    </ds-alert>
  `,
})
export class PaymentSettingsComponent {}
```

## Inputs and output

| Input | Type | Default | When to set it |
| --- | --- | --- | --- |
| `variant` | `AlertVariant` | `'info'` | Use `info` for context, `success` for a completed action, `warning` for a situation that needs attention, or `error` for a failure. |
| `title` | `string \| undefined` | `undefined` | Supply a short title when it helps readers scan the message. |
| `showIcon` | `boolean` | `true` | Set `[showIcon]="false"` to hide the built-in decorative variant icon. |
| `dismissible` | `boolean` | `false` | Set `[dismissible]="true"` to expose a dismiss button. |
| `dismissLabel` | `string` | `'Dismiss alert'` | Supply a translated label or a more specific accessible name when several Alerts appear together. |
| `announcement` | `AlertAnnouncement` | `'off'` | Use `off` for static messages, `polite` for routine background updates, or `assertive` for urgent updates that warrant interruption. |

`(dismissed)` emits a `void` event when the dismiss button is activated. The consumer controls when the Alert is removed and where focus moves if the focused dismiss button disappears.

## Project body content and an action

Add `dsAlertBody` to an element for short body text with optional inline markup. The title and body are independently optional. Provide at least one of them for a meaningful message.

Add `dsAlertAction` to one optional native control. Use an anchor with `href` for navigation or a `button` with `type="button"` and a click handler for an in-place command. The consumer owns the action and its outcome.

## Handle dismissal and focus

In this example, `showError` is a consumer-owned `signal(true)`, and `retrySave()` is the consumer's command handler. The Save button remains available when the Alert is removed.

```html
<button #saveButton type="button" (click)="retrySave()">Save changes</button>

@if (showError()) {
  <ds-alert
    variant="error"
    title="Changes could not be saved"
    [dismissible]="true"
    dismissLabel="Dismiss save error"
    (dismissed)="showError.set(false); saveButton.focus()"
  >
    <span dsAlertBody>Check your connection and try again.</span>
    <button dsAlertAction type="button" (click)="retrySave()">Try again</button>
  </ds-alert>
}
```

## Announce changes to a mounted Alert

Choose announcement urgency independently of the visual variant. Set the mode before the update and keep the Alert mounted while the message changes. The live region covers the title and body. If your application needs to announce a newly inserted Alert, use an already mounted live region at page level.

```html
<ds-alert variant="info" announcement="polite" [showIcon]="false">
  <span dsAlertBody>{{ syncMessage() }}</span>
</ds-alert>
```

## Check both brands and narrow layouts

Alert inherits the design-system tokens from its surrounding brand scope. The showcase's brand picker switches between Luma and Nova. Alert also adapts to its own container width, including a narrow container on a wide screen. Start the app with `npm start` and use **Responsive preview** to compare variants and toggle optional parts at both widths. [Showcase template](../src/app/showcase/showcase.component.html)
