import { Component } from '@angular/core';
import {BaseBlock} from '../base-block/base-block';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-header-block',
  imports: [
    FormsModule
  ],
  templateUrl: './header-block.html',
  styleUrl: './header-block.css',
})
export class HeaderBlock extends BaseBlock {

}
