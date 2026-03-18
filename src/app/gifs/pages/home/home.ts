import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  viewChild,
} from '@angular/core';
import { GifList } from '../../components/gif-list/gif-list';
import { SearcherInput } from '../../components/searcher-input/searcher-input';
import { GifService } from '../../services/gifs.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [GifList, SearcherInput],
})
export class HomePage implements AfterViewInit, OnDestroy {
  gifService = inject(GifService);
  gifsList = this.gifService.gifsList;

  private sentinel = viewChild<ElementRef<HTMLDivElement>>('sentinel');
  private observer: IntersectionObserver | null = null;

  ngAfterViewInit() {
    const sentinelEl = this.sentinel()?.nativeElement;
    if (!sentinelEl) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !this.gifService.isLoading()) {
          const query = this.gifService.currentQuery();
          if (query) {
            this.gifService.searchGifs(query, false);
          } else {
            this.gifService.getTrendingGifs(false);
          }
        }
      },
      { threshold: 0.1 },
    );

    this.observer.observe(sentinelEl);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
