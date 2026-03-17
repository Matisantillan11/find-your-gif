import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { GifService } from '../../services/gifs.service';
import { GiftCard } from '../../components/gif-card/gif-card';
import { GifList } from '../../components/gif-list/gif-list';

@Component({
  selector: 'app-gif-details',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [GiftCard, GifList],
  templateUrl: './gif-details.html',
})
export class GifDetails {
  private route = inject(ActivatedRoute);
  private gifService = inject(GifService);

  gifDetails = this.gifService.gifDetails;
  gifsRelated = this.gifService.gifsRelatedToAGif;
  isLoading = this.gifService.isLoading;

  constructor() {
    this.route.params.pipe(takeUntilDestroyed()).subscribe((params) => {
      const gifId = params['id'];
      this.gifService.getGifById(gifId);
      this.gifService.getGifsRelatedToAGif(gifId);
    });
  }
}
