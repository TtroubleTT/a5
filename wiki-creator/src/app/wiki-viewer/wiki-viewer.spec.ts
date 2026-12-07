import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WikiViewer } from './wiki-viewer';

describe('WikiViewer', () => {
  let component: WikiViewer;
  let fixture: ComponentFixture<WikiViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WikiViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(WikiViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
