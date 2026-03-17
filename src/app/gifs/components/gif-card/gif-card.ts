import { Component, Input } from '@angular/core';
import { LinkBtn } from './link-btn/link-btn';

@Component({
  selector: 'app-gif-card',
  templateUrl: './gif-card.html',
  imports: [LinkBtn],
})
export class GiftCard {
  @Input() source!: string;
  @Input() alt!: string;
  @Input() title!: string;
}
