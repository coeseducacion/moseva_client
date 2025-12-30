import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FichaAvanceComponent } from './ficha-avance.component';

describe('FichaAvanceComponent', () => {
  let component: FichaAvanceComponent;
  let fixture: ComponentFixture<FichaAvanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FichaAvanceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FichaAvanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
