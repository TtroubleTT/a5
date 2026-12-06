import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class WikiService {
  public paragraph: string = "paragraph";
  public image: string = "image";
  public header: string = "header";

  public sections: any[] = [];

  public addBlock(type: string)
  {
    this.sections.push({
      id: crypto.randomUUID(),
      type: type,
      content: "",
    });
  }

  public updateBlock(id:string, content: any)
  {
    const section = this.sections.find(section => section.id === id);

    if (section)
    {
      section.content = content;
    }
  }

  public deleteBlock(id:string)
  {
    this.sections = this.sections.filter(section => section.id !== id);
  }
}
