import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environments } from '../../../environments/environments';
import { GiphyByIdResponse, GiphyItem, GiphyResponse } from '../interfaces/giphy.interface';
import { type Gif } from '../interfaces/gif.interface';

const PAGE_SIZE = 20;

@Injectable({
  providedIn: 'root',
})
export class GifService {
  private http = inject(HttpClient);

  gifsList = signal<Array<Gif>>([]);
  gifsRelatedToAGif = signal<Array<Gif>>([]);
  gifDetails = signal<Gif | null>(null);
  isLoading = signal<boolean>(false);

  constructor() {
    this.getTrendingGifs();
  }

  mapGiphyItemToGif(item: GiphyItem): Gif {
    const bytes = parseInt(item.images.original.size ?? '0', 10);
    return {
      id: item.id,
      title: item.title,
      source: item.images.original.url,
      alt: item.alt_text,
      url: item.url,
      rating: item.rating.toUpperCase(),
      width: item.images.original.width,
      height: item.images.original.height,
      size: bytes ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : '—',
      frames: item.images.original.frames ?? '—',
      username: `@${item.user?.username || item.username || 'unknown'}`,
      updatedAt: item.import_datetime
        ? new Date(item.import_datetime).toLocaleDateString('en-US')
        : '—',
    };
  }

  mapGiphyResponseToGif(items: Array<GiphyItem>): Array<Gif> | undefined {
    return items?.map((gif) => {
      const bytes = parseInt(gif.images.original.size ?? '0', 10);
      return {
        id: gif.id,
        title: gif.title,
        source: gif.images.original.url,
        alt: gif.alt_text,
        url: gif.url,
        rating: gif.rating.toUpperCase(),
        width: gif.images.original.width,
        height: gif.images.original.height,
        size: bytes ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : '—',
        frames: gif.images.original.frames ?? '—',
        username: `@${gif.user?.username || gif.username || 'unknown'}`,
        updatedAt: gif.import_datetime
          ? new Date(gif.import_datetime).toLocaleDateString('en-US')
          : '—',
      };
    });
  }

  private trendingOffset = 0;
  private searchOffset = 0;
  currentQuery = signal<string>('');

  getTrendingGifs(reset = true) {
    if (reset) {
      this.trendingOffset = 0;
      this.currentQuery.set('');
    }
    this.isLoading.set(true);
    return this.http
      .get<GiphyResponse>(`${environments.baseUrl}/trending`, {
        params: {
          api_key: environments.apiKey as string,
          limit: PAGE_SIZE,
          offset: this.trendingOffset,
        },
      })
      .subscribe((response) => {
        const gifs = this.mapGiphyResponseToGif(response.data) ?? [];
        this.trendingOffset += PAGE_SIZE;
        if (reset) {
          this.gifsList.set(gifs);
        } else {
          this.gifsList.update((current) => [...current, ...gifs]);
        }
        this.isLoading.set(false);
      });
  }

  searchGifs(query: string, reset = true) {
    if (reset) {
      this.currentQuery.set(query);
      this.searchOffset = 0;
      this.trendingOffset = 0;
    }
    this.isLoading.set(true);
    return this.http
      .get<GiphyResponse>(`${environments.baseUrl}/search`, {
        params: {
          api_key: environments.apiKey as string,
          q: this.currentQuery(),
          limit: PAGE_SIZE,
          offset: this.searchOffset,
        },
      })
      .subscribe((response) => {
        const gifs = this.mapGiphyResponseToGif(response.data) ?? [];
        this.searchOffset += PAGE_SIZE;
        if (reset) {
          this.gifsList.set(gifs);
        } else {
          this.gifsList.update((current) => [...current, ...gifs]);
        }
        this.isLoading.set(false);
      });
  }

  getGifsRelatedToAGif(id: string) {
    this.isLoading.set(true);
    return this.http
      .get<GiphyResponse>(`${environments.baseUrl}/related`, {
        params: {
          api_key: environments.apiKey as string,
          gif_id: id,
          limit: 8,
        },
      })
      .subscribe((response) => {
        const gifs = this.mapGiphyResponseToGif(response.data) ?? [];
        this.gifsRelatedToAGif.set(gifs);
        this.isLoading.set(false);
      });
  }

  getGifById(id: string) {
    this.isLoading.set(true);
    return this.http
      .get<GiphyByIdResponse>(`${environments.baseUrl}/${id}`, {
        params: {
          api_key: environments.apiKey as string,
        },
      })
      .subscribe((response) => {
        const gif = this.mapGiphyItemToGif(response.data);
        this.gifDetails.set(gif);
        this.isLoading.set(false);
      });
  }
}
