import {Component, OnInit, signal} from '@angular/core';
import {WikiService} from '../services/wiki';
import {WikiPage} from '../models/wiki-page';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  public pages = signal<WikiPage[]>([]);

  constructor(public wikiService: WikiService) {
  }

  async ngOnInit()
  {
    this.pages.set(await this.wikiService.getSavedPages());
  }

  public async deletePage(id: string)
  {
    await this.wikiService.deletePage(id);

    this.pages.update(pages =>
      pages.filter(page => page.id !== id)
    );
  }

  public async clear()
  {
    await this.wikiService.clear();
  }
}
