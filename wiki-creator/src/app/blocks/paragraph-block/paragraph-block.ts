import {Component, Input} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {WikiService} from '../../services/wiki';

@Component({
  selector: 'app-paragraph-block',
  imports: [
    FormsModule
  ],
  standalone: true,
  templateUrl: './paragraph-block.html',
  styleUrl: './paragraph-block.css',
})
export class ParagraphBlock {
  @Input() id: string = "";

  @Input() paragraphContent: string = "";

  @Input() submitted: boolean = false;

  constructor(public wikiService: WikiService) {
  }

  submitParagraph()
  {
    this.submitted = true;
    this.wikiService.update(this.id, this.submitted, this.paragraphContent);
  }
}
