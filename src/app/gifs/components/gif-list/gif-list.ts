import { Component, computed, inject, signal } from '@angular/core';
import { GiftCard } from '../gif-card/gif-card';
import { GifService } from '../../services/gifs.service';

const mockData = [
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-1.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-2.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-3.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-4.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-5.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-6.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-7.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-8.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-9.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-10.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
  {
    source: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-11.jpg',
    alt: 'Gift card',
    title: 'Gift card',
  },
];

@Component({
  selector: 'app-gif-list',
  templateUrl: './gif-list.html',
  imports: [GiftCard],
})
export class GifList {
  gifService = inject(GifService);
  groupedGiftsList = computed(() =>
    this.gifService.trendingGifs().reduce(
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
