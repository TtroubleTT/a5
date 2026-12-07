import { Component } from '@angular/core';
import {ImageBlock} from '../blocks/image-block/image-block';
import {FormsModule} from '@angular/forms';
import {WikiService} from '../services/wiki';

@Component({
  selector: 'app-page-details',
  imports: [
    FormsModule
  ],
  templateUrl: './page-details.html',
  styleUrl: './page-details.css',
})
export class PageDetails {

  constructor(public wikiService: WikiService) {
  }

  public imagePreview: string | null = null;
  public isDragging: boolean = false;

  ngOnInit() {
    this.imagePreview = this.wikiService.currentPage?.image ?? null;
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;

    const file = event.dataTransfer?.files[0];

    if (file) {
      this.loadImage(file);
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      this.loadImage(file);
    }
  }

  loadImage(file: File) {
    if (!file.type.startsWith('image/')) {
      return;
    }

    this.imagePreview = URL.createObjectURL(file);
    const reader = new FileReader();

    reader.onload = () => {
      if (this.wikiService.currentPage) {
        this.wikiService.currentPage.image = reader.result as string;
      }
    };

    reader.readAsDataURL(file);
  }

  removeImage() {
    this.imagePreview = null;

    if (this.wikiService.currentPage) {
      this.wikiService.currentPage.image = null;
    }
  }
}
