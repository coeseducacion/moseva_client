import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FichaLlenadoModalComponent } from './ficha-llenado-modal.component';

describe('FichaLlenadoModalComponent', () => {
  let component: FichaLlenadoModalComponent;
  let fixture: ComponentFixture<FichaLlenadoModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FichaLlenadoModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FichaLlenadoModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
