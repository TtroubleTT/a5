import { Injectable } from '@angular/core';
import {WikiPage} from '../models/wiki-page';
import {StorageService} from './storage';
import {WikiBlock} from '../models/wiki-block';

@Injectable({
  providedIn: 'root',
})
export class WikiService {
  public paragraph: string = "paragraph";
  public image: string = "image";
  public header: string = "header";

  private pageIdsKey:string = "page-ids";
  private pagePrefixKey:string = "page:";

  public currentPage: WikiPage | null = null;

  constructor(private storageService: StorageService) {
  }

  get sections(): WikiBlock[] {
    return this.currentPage?.sections ?? [];
  }

  public createPage()
  {
    this.currentPage  = {
      id: crypto.randomUUID(),
      title: "New Page",
      image: null,
      sections: [],
    };
  }

  public addBlock(type: string)
  {
    if (!this.currentPage)
    {
      return;
    }

    const block: WikiBlock = {
      id: crypto.randomUUID(),
      type: type,
      content: ""
    };

    this.sections.push(block);
  }

  public updateBlock(id:string, content: any)
  {
    if (!this.currentPage)
    {
      return;
    }

    const block = this.sections.find(section => section.id === id);

    if (block)
    {
      block.content = content;
    }
  }

  public deleteBlock(id:string)
  {
    if (!this.currentPage)
    {
      return;
    }

    this.currentPage.sections = this.sections.filter(section => section.id !== id);
  }

  public async submitPage()
  {
    if (!this.currentPage)
    {
      return;
    }

    const pageIds: string[] = await  this.storageService.get(this.pageIdsKey) ?? [];

    if (!pageIds.includes(this.currentPage.id))
    {
      pageIds.push(this.currentPage.id);
    }

    await this.storageService.set(this.pageIdsKey, pageIds);
    await this.storageService.set(this.pagePrefixKey + this.currentPage.id, this.currentPage);
    this.currentPage = null;
  }

  public async getSavedPages(): Promise<WikiPage[]> {
    const pageIds: string[] = await this.storageService.get(this.pageIdsKey) ?? [];
    const pages: WikiPage[] = [];

    for (const id of pageIds)
    {
      const page: WikiPage | null = await this.storageService.get(this.pagePrefixKey + id);
      if (page)
      {
        pages.push(page);
      }
    }

    return pages;
  }

  public async deletePage(id: string)
  {
    const pageIds: string[] = await this.storageService.get(this.pageIdsKey) ?? [];
    const updatedIds = pageIds.filter(pageId => pageId !== id);

    await this.storageService.set(this.pageIdsKey, updatedIds);
    await this.storageService.remove(this.pagePrefixKey + id);
  }

  public async clear()
  {
    await this.storageService.reset();
  }
}
