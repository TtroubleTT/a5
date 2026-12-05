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
  public blockAdded = output<string>();

  constructor(public wikiService: WikiService) {
  }

  addBlock(type: string)
  {
    this.blockAdded.emit(type);
  }
}
