import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-gif-metadata',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid grid-cols-3 gap-x-6 gap-y-8">
      <div class="flex flex-col gap-1">
        <p class="text-sm text-gray-400">Dimensions</p>
        <p class="text-xl font-bold text-gray-100">{{ width() }} x {{ height() }} px</p>
      </div>
      <div class="flex flex-col gap-1">
        <p class="text-sm text-gray-400">Frames</p>
        <p class="text-xl font-bold text-gray-100">{{ frames() }}</p>
      </div>
      <div class="flex flex-col gap-1">
        <p class="text-sm text-gray-400">Uploader</p>
        <p class="text-xl font-bold text-gray-100">{{ username() }}</p>
      </div>
      <div class="flex flex-col gap-1">
        <p class="text-sm text-gray-400">Size</p>
        <p class="text-xl font-bold text-gray-100">{{ size() }}</p>
      </div>
      <div class="flex flex-col gap-1">
        <p class="text-sm text-gray-400">Rating</p>
        <p class="text-xl font-bold text-gray-100">{{ rating() }}</p>
      </div>
      <div class="flex flex-col gap-1">
        <p class="text-sm text-gray-400">Upload Date</p>
        <p class="text-xl font-bold text-gray-100">{{ updatedAt() }}</p>
      </div>
    </div>
  `,
})
export class GifMetadata {
  width = input.required<string>();
  height = input.required<string>();
  frames = input.required<string>();
  username = input.required<string>();
  size = input.required<string>();
  rating = input.required<string>();
  updatedAt = input.required<string>();
}
