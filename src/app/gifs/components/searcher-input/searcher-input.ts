import { Component, inject } from '@angular/core';
import { GifService } from '../../services/gifs.service';

@Component({
  selector: 'app-searcher-input',
  templateUrl: './searcher-input.html',
})
export class SearcherInput {
  private gifService = inject(GifService);

  onSearch(value: string) {
    if (!value || value.length < 3) {
      this.gifService.getTrendingGifs();
      return;
    }
    this.gifService.searchGifs(value);
  }
}
