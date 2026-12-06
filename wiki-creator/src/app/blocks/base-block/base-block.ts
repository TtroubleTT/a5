import {Directive, Input} from '@angular/core';
import {WikiService} from '../../services/wiki';

@Directive()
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
