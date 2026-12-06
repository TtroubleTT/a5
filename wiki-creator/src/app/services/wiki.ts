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
      submitted: false,
      content: "",
    });
  }

  public update(id:string, submitted: boolean, content: any)
  {
    const section = this.sections.find(section => section.id === id);

    if (section)
    {
      section.submitted = submitted;
      section.content = content;
    }
  }
}
