import { Component } from '@angular/core';
import { GifList } from '../../components/gif-list/gif-list';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  imports: [GifList],
})
export class HomePage {}
