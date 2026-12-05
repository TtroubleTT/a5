import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WikiEditor} from './wiki-editor/wiki-editor';
import {Navbar} from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WikiEditor, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('wiki-creator');
}
