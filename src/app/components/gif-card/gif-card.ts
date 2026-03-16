import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-gif-card',
  templateUrl: './gif-card.html',
})
export class GiftCard {
  @Input() source!: string;
  @Input() alt!: string;
  @Input() title!: string;
}
