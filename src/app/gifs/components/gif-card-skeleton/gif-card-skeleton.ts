import { Component } from '@angular/core';

@Component({
  selector: 'app-gif-card-skeleton',
  template: `
    <div class="w-full h-full rounded-md overflow-hidden">
      <div class="w-full min-w-[220px] bg-white/10 animate-pulse" style="aspect-ratio: 1 / 1"></div>
    </div>
  `,
})
export class GifCardSkeleton {}
