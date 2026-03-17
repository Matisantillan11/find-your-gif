import { Component, signal } from '@angular/core';
import { GifList } from '../../components/gif-list/gif-list';
import { SearcherInput } from '../../components/searcher-input/searcher-input';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  imports: [GifList, SearcherInput],
})
export class HomePage {}
