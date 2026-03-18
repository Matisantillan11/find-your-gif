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
    return {
      id: item.id,
      title: item.title,
      source: item.images.original.url,
      alt: item.alt_text,
      url: item.url,
    };
  }

  mapGiphyResponseToGif(items: Array<GiphyItem>): Array<Gif> | undefined {
    return items?.map((gif) => ({
      id: gif.id,
      title: gif.title,
      source: gif.images.original.url,
      alt: gif.alt_text,
      url: gif.url,
    }));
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
