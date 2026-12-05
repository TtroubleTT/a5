import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlockSelector } from './block-selector';

describe('BlockSelector', () => {
  let component: BlockSelector;
  let fixture: ComponentFixture<BlockSelector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlockSelector],
    }).compileComponents();

    fixture = TestBed.createComponent(BlockSelector);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
