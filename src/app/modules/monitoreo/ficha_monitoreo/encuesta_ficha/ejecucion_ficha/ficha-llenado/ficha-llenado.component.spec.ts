import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FichaLlenadoComponent } from './ficha-llenado.component';

describe('FichaLlenadoComponent', () => {
  let component: FichaLlenadoComponent;
  let fixture: ComponentFixture<FichaLlenadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FichaLlenadoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FichaLlenadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
