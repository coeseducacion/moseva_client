import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KitsIeComponent } from './kits-ie.component';

describe('KitsIeComponent', () => {
  let component: KitsIeComponent;
  let fixture: ComponentFixture<KitsIeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ KitsIeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KitsIeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
