import { Component } from '@angular/core';
import {WikiService} from '../services/wiki';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  constructor(public wikiService: WikiService) {
  }

  public async clear()
  {
    await this.wikiService.clear();
  }
}
