import {Component, ElementRef, Input, SimpleChanges, ViewChild} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {BaseBlock} from '../base-block/base-block';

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
