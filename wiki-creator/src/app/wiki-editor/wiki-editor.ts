import { Component } from '@angular/core';
import {BlockSelector} from '../block-selector/block-selector';
import {ParagraphBlock} from '../blocks/paragraph-block/paragraph-block';
import {ImageBlock} from '../blocks/image-block/image-block';
import {WikiService} from '../services/wiki';

@Component({
  selector: 'app-wiki-editor',
  imports: [BlockSelector, ParagraphBlock, ImageBlock],
  templateUrl: './wiki-editor.html',
  styleUrl: './wiki-editor.css',
})
export class WikiEditor {

  constructor(public wikiService: WikiService) {
  }
}
