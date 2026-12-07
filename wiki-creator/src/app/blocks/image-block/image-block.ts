import { Component } from '@angular/core';
import {BaseBlock} from '../base-block/base-block';
import {WikiService} from '../../services/wiki';

@Component({
  selector: 'app-image-block',
  imports: [],
  standalone: true,
  templateUrl: './image-block.html',
  styleUrl: './image-block.css',
})
export class ImageBlock extends BaseBlock {
  public imagePreview: string | null = null;
  public isDragging: boolean = false;

  constructor(wikiService: WikiService) {
    super(wikiService);
  }

  ngOnInit() {
    if (this.content)
    {
      this.imagePreview = this.content;
    }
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
      this.content = reader.result as string;
      this.submit();
    };

    reader.readAsDataURL(file);
  }

}
