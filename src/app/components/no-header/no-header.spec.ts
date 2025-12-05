import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoHeader } from './no-header';

describe('NoHeader', () => {
  let component: NoHeader;
  let fixture: ComponentFixture<NoHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
