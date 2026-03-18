import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { GiftCard } from '../gif-card/gif-card';
import { GifCardSkeleton } from '../gif-card-skeleton/gif-card-skeleton';
import { type Gif } from '../../interfaces/gif.interface';

const SKELETON_COUNT = 20;
const COLUMN_COUNT = 4;

@Component({
  selector: 'app-gif-list',
  templateUrl: './gif-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [GiftCard, GifCardSkeleton],
})
export class GifList {
  gifsList = input.required<Array<Gif>>();
  isLoading = input<boolean>(false);
  searchQuery = input<string>('');

  groupedGiftsList = computed(() =>
    this.gifsList().reduce(
      (acc, gif, index) => {
        const columnIndex = index % COLUMN_COUNT;
        if (!acc[columnIndex]) {
          acc[columnIndex] = [];
        }
        acc[columnIndex].push(gif);
        return acc;
      },
      [] as Array<Array<Gif>>,
    ),
  );

  readonly skeletonColumns = Array.from({ length: COLUMN_COUNT }, (_, col) =>
    Array.from(
      { length: Math.ceil(SKELETON_COUNT / COLUMN_COUNT) },
      (__, row) => col * Math.ceil(SKELETON_COUNT / COLUMN_COUNT) + row,
    ),
  );

  readonly skeletonRow = Array.from({ length: COLUMN_COUNT });
}
