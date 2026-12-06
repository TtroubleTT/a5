import {Component, Input} from '@angular/core';
import {WikiService} from '../../services/wiki';

@Component({
  selector: 'app-base-block',
  imports: [],
  templateUrl: './base-block.html',
  styleUrl: './base-block.css',
})
export class BaseBlock {
  @Input() id: string = "";

  @Input() content: any = "";

  constructor(public wikiService: WikiService) {
  }

  submit()
  {
    this.wikiService.updateBlock(this.id, this.content);
  }

  delete()
  {
    this.wikiService.deleteBlock(this.id);
  }
}
