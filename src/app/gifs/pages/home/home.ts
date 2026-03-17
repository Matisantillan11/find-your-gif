import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GifList } from '../../components/gif-list/gif-list';
import { SearcherInput } from '../../components/searcher-input/searcher-input';
import { GifService } from '../../services/gifs.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [GifList, SearcherInput],
})
export class HomePage {
  gifService = inject(GifService);
  gifsList = this.gifService.gifsList;
}
