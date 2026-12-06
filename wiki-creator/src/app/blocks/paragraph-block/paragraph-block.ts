import {Component, ElementRef, Input, SimpleChanges, ViewChild} from '@angular/core';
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

  @ViewChild('editor') editor!: ElementRef<HTMLTextAreaElement>;

  constructor(public wikiService: WikiService) {
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['paragraphContent']) {
      setTimeout(() => {
        if (this.editor) {
          this.resizeTextarea(this.editor.nativeElement);
        }
      });
    }
  }

  submitParagraph()
  {
    this.wikiService.updateBlock(this.id, this.paragraphContent);
  }

  deleteParagraph()
  {
    this.wikiService.deleteBlock(this.id);
  }

  resizeTextarea(textarea: HTMLTextAreaElement) {
    console.log("hi")
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
  }
}
