import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environments } from '../../../environments/environments';
import { GiphyItem, GiphyResponse } from '../interfaces/giphy.interface';
import { Gif } from '../interfaces/gif.interface';

@Injectable({
  providedIn: 'root',
})
export class GifService {
  private http = inject(HttpClient);

  gifsList = signal<Array<Gif>>([]);

  constructor() {
    this.getTrendingGifs();
  }

  mapGiphyItemToGif(item: GiphyItem): Gif {
    return {
      id: item.id,
      title: item.title,
      source: item.images.original.url,
      alt: item.alt_text,
    };
  }

  mapGiphyResponseToGif(items: Array<GiphyItem>): Array<Gif> | undefined {
    return items?.map((gif) => ({
      id: gif.id,
      title: gif.title,
      source: gif.images.original.url,
      alt: gif.alt_text,
    }));
  }

  getTrendingGifs() {
    return this.http
      .get<GiphyResponse>(`${environments.baseUrl}/trending`, {
        params: {
          api_key: environments.apiKey as string,
          limit: 20,
        },
      })
      .subscribe((response) => {
        const gifs = this.mapGiphyResponseToGif(response.data) ?? [];
        this.gifsList.set(gifs);
      });
  }

  searchGifs(query: string) {
    return this.http
      .get<GiphyResponse>(`${environments.baseUrl}/search`, {
        params: {
          api_key: environments.apiKey as string,
          q: query,
          limit: 20,
        },
      })
      .subscribe((response) => {
        const gifs = this.mapGiphyResponseToGif(response.data) ?? [];
        this.gifsList.set(gifs);
      });
  }
}
