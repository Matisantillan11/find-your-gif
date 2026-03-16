import { Component } from '@angular/core';
import { GiftCard } from '../gif-card/gif-card';

@Component({
  selector: 'app-gif-list',
  templateUrl: './gif-list.html',
  imports: [GiftCard],
})
export class GifList {
  gifList = [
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

  groupedGiftList = this.gifList.reduce<
    Array<Array<{ source: string; alt: string; title: string }>>
  >(
    (acc, gif, index) => {
      const groupIndex = Math.floor(index / 3);
      if (!acc[groupIndex]) {
        acc[groupIndex] = [];
      }
      acc[groupIndex].push(gif);
      return acc;
    },
    [] as Array<Array<{ source: string; alt: string; title: string }>>,
  );
}
