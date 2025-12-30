import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FichaMantComponent } from './ficha-mant.component';

describe('FichaMantComponent', () => {
  let component: FichaMantComponent;
  let fixture: ComponentFixture<FichaMantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FichaMantComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FichaMantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
