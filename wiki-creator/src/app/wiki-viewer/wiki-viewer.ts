import {Component, OnInit, signal} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { WikiService } from '../services/wiki';
import { WikiPage } from '../models/wiki-page';

@Component({
  selector: 'app-wiki-viewer',
  standalone: true,
  imports: [],
  templateUrl: './wiki-viewer.html',
  styleUrl: './wiki-viewer.css'
})
export class WikiViewer implements OnInit {
  public page = signal<WikiPage | null>(null);

  constructor(
    private route: ActivatedRoute,
    private wikiService: WikiService
  ) {}

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      const pages = await this.wikiService.getSavedPages();
      this.page.set(pages.find(page => page.id === id) ?? null);
    }
  }
}
