import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-gif-card-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full rounded-md overflow-hidden" aria-hidden="true">
      <div class="w-full bg-gray-500 animate-pulse" style="aspect-ratio: 1 / 1"></div>
    </div>
  `,
})
export class GifCardSkeleton {}
