import { WikiBlock } from './wiki-block';

export interface WikiPage {
  id: string;
  title: string;
  image: string | null;
  sections: WikiBlock[];
}
