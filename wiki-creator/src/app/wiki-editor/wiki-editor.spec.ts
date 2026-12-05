import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WikiEditor } from './wiki-editor';

describe('WikiEditor', () => {
  let component: WikiEditor;
  let fixture: ComponentFixture<WikiEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WikiEditor],
    }).compileComponents();

    fixture = TestBed.createComponent(WikiEditor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
