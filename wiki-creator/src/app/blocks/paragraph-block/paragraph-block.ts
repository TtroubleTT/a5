import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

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
  public paragraphContent: string = "";

  public submitted: boolean = false;

  submitParagraph()
  {
    this.submitted = true;
  }
}
