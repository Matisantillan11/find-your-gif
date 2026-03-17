import { Component, inject, Input } from '@angular/core';
import { LinkBtn } from './link-btn/link-btn';
import { Router } from '@angular/router';

@Component({
  selector: 'app-gif-card',
  templateUrl: './gif-card.html',
  imports: [LinkBtn],
})
export class GiftCard {
  private router = inject(Router);

  @Input() id!: string;
  @Input() source!: string;
  @Input() alt!: string;
  @Input() title!: string;

  navigateToGiftsDetails() {
    this.router.navigate(['/gif', this.id]);
  }
}
