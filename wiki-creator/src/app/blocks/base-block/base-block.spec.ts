import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaseBlock } from './base-block';

describe('BaseBlock', () => {
  let component: BaseBlock;
  let fixture: ComponentFixture<BaseBlock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BaseBlock],
    }).compileComponents();

    fixture = TestBed.createComponent(BaseBlock);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
