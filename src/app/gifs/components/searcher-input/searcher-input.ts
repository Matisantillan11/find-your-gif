import { Component, inject } from '@angular/core';
import { GifService } from '../../services/gifs.service';

@Component({
  selector: 'app-searcher-input',
  templateUrl: './searcher-input.html',
})
export class SearcherInput {
  private gifService = inject(GifService);

  onResetTrendingList(value: string) {
    if (!value || value.length === 0) {
      this.gifService.getTrendingGifs();
      return;
    }
  }

  onSearch(value: string) {
    this.gifService.searchGifs(value);
  }
}
