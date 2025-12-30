import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActasIeComponent } from './actas-ie.component';

describe('ActasIeComponent', () => {
  let component: ActasIeComponent;
  let fixture: ComponentFixture<ActasIeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ActasIeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ActasIeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
