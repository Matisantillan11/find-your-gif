import { Component, computed, effect, inject, Input } from '@angular/core';
import { GiftCard } from '../gif-card/gif-card';
import { GifService } from '../../services/gifs.service';

@Component({
  selector: 'app-gif-list',
  templateUrl: './gif-list.html',
  imports: [GiftCard],
})
export class GifList {
  gifService = inject(GifService);

  groupedGiftsList = computed(() =>
    this.gifService.gifsList().reduce(
      (acc, gif, index) => {
        const columnIndex = index % 4;
        if (!acc[columnIndex]) {
          acc[columnIndex] = [];
        }
        acc[columnIndex].push(gif);
        return acc;
      },
      [] as Array<Array<{ source: string; alt: string; title: string }>>,
    ),
  );
}
