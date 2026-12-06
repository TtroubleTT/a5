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

  constructor(public wikiService: WikiService) {
  }

  submitParagraph()
  {
    this.wikiService.update(this.id, this.paragraphContent);
  }

  resizeTextarea(event: Event) {
    const textarea = event.target as HTMLTextAreaElement;

    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
  }
}
