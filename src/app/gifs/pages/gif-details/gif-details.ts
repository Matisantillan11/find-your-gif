import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { GifService } from '../../services/gifs.service';

import { GifList } from '../../components/gif-list/gif-list';

const SKELETON_COUNT = 20;
const COLUMN_COUNT = 4;

@Component({
  selector: 'app-gif-details',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [GifList],
  templateUrl: './gif-details.html',
})
export class GifDetails {
  private route = inject(ActivatedRoute);
  private gifService = inject(GifService);

  gifDetails = this.gifService.gifDetails;
  gifsRelated = this.gifService.gifsRelatedToAGif;
  isLoading = this.gifService.isLoading;

  readonly skeletonColumns = Array.from({ length: COLUMN_COUNT }, (_, col) =>
    Array.from(
      { length: Math.ceil(SKELETON_COUNT / COLUMN_COUNT) },
      (__, row) => col * Math.ceil(SKELETON_COUNT / COLUMN_COUNT) + row,
    ),
  );

  constructor() {
    this.route.params.pipe(takeUntilDestroyed()).subscribe((params) => {
      const gifId = params['id'];
      this.gifService.getGifById(gifId);
      this.gifService.getGifsRelatedToAGif(gifId);
    });
  }
}
