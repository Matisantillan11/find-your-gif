import { Component, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroPaperAirplaneSolid } from '@ng-icons/heroicons/solid';

@Component({
  selector: 'app-redirect-btn',
  templateUrl: './redirect-btn.html',
  imports: [NgIcon],
  viewProviders: [provideIcons({ heroPaperAirplaneSolid })],
})
export class RedirectBtn {
  private router = inject(Router);

  @Input() id!: string;

  redirectToGifsDetails() {
    this.router.navigate(['/gif', this.id]);
  }
}
