import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class WikiService {
  public paragraph: string = "paragraph";
  public image: string = "image";

  public sections: any[] = [];

  public addBlock(type: string)
  {
    this.sections.push({
      id: crypto.randomUUID(),
      type: type,
    });
  }
}
