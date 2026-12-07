import { Component } from '@angular/core';
import {BlockSelector} from '../block-selector/block-selector';
import {ParagraphBlock} from '../blocks/paragraph-block/paragraph-block';
import {ImageBlock} from '../blocks/image-block/image-block';
import {WikiService} from '../services/wiki';
import {HeaderBlock} from '../blocks/header-block/header-block';
import {Router} from '@angular/router';
import {PageDetails} from '../page-details/page-details';

@Component({
  selector: 'app-wiki-editor',
  imports: [BlockSelector, ParagraphBlock, ImageBlock, HeaderBlock, PageDetails],
  templateUrl: './wiki-editor.html',
  styleUrl: './wiki-editor.css',
})
export class WikiEditor {

  constructor(public wikiService: WikiService, private router: Router) {
  }

  ngOnInit() {
    if (this.wikiService.currentPage)
    {
      return;
    }

    this.wikiService.createPage();
  }

  public async submitPage()
  {
    await this.wikiService.submitPage();
    await this.router.navigate(['/']);
  }
}
