import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-gif-preview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-3 w-full lg:max-w-[480px] shrink-0">
      <h1 class="text-2xl font-bold text-gray-100 leading-tight">{{ title() }}</h1>
      <img class="w-full h-auto rounded-xl shadow-lg" [src]="source()" [alt]="alt()" />
    </div>
  `,
})
export class GifPreview {
  title = input.required<string>();
  source = input.required<string>();
  alt = input.required<string>();
}
