import {Component, ElementRef, SimpleChanges, ViewChild} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {BaseBlock} from '../base-block/base-block';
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
export class ParagraphBlock extends BaseBlock {
  @ViewChild('editor') editor!: ElementRef<HTMLTextAreaElement>;

  constructor(wikiService: WikiService) {
    super(wikiService);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['content']) {
      setTimeout(() => {
        if (this.editor) {
          this.resizeTextarea(this.editor.nativeElement);
        }
      });
    }
  }

  resizeTextarea(textarea: HTMLTextAreaElement) {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
  }
}
