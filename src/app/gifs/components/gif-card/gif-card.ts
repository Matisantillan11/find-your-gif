import { Component, input } from '@angular/core';
import { LinkBtn } from './link-btn/link-btn';
import { RedirectBtn } from './redirect-btn/redirect-btn';

@Component({
  selector: 'app-gif-card',
  templateUrl: './gif-card.html',
  imports: [LinkBtn, RedirectBtn],
})
export class GiftCard {
  id = input.required<string>();
  source = input.required<string>();
  alt = input.required<string>();
  url = input.required<string>();
  title = input.required<string>();
}
