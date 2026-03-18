import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-giphy-link',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      [href]="url()"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-2 inline-flex items-center justify-center gap-2 mx-auto md:mx-0 px-5 py-2.5 border-gray-50 hover:text-brand-brand900 hover:bg-white transition-colors hover:cursor-pointer bg-transparent border rounded-4xl text-sm font-semibold text-white w-fit"
    >
      View on Giphy
      <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    </a>
  `,
})
export class GiphyLink {
  url = input.required<string>();
}
