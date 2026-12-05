import { Routes } from '@angular/router';
import { WikiEditor } from './wiki-editor/wiki-editor';
import {Home} from './home/home';

export const routes: Routes = [
  { path: '', component: Home},
  { path: 'editor', component: WikiEditor},
];
