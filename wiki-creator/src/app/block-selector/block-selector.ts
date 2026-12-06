import {Component, output} from '@angular/core';
import {WikiService} from '../services/wiki';

@Component({
  selector: 'app-block-selector',
  standalone: true,
  imports: [],
  templateUrl: './block-selector.html',
  styleUrl: './block-selector.css',
})
export class BlockSelector {
  constructor(public wikiService: WikiService) {
  }

  addBlock(type: string)
  {
    this.wikiService.addBlock(type);
  }
}
