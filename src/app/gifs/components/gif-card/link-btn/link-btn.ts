import { Component, Input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroLinkSolid } from '@ng-icons/heroicons/solid';

@Component({
  selector: 'app-link-btn',
  templateUrl: './link-btn.html',
  imports: [NgIcon],
  viewProviders: [provideIcons({ heroLinkSolid })],
})
export class LinkBtn {
  @Input() source!: string;

  copyToClipboard() {
    navigator.clipboard.writeText(this.source);
  }
}
