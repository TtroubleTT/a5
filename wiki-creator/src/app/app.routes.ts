import { Routes } from '@angular/router';
import { WikiEditor } from './wiki-editor/wiki-editor';
import {Home} from './home/home';
import { WikiViewer } from './wiki-viewer/wiki-viewer';

export const routes: Routes = [
  { path: '', component: Home},
  { path: 'editor', component: WikiEditor},
  { path: 'wiki/:id', component: WikiViewer},
];
