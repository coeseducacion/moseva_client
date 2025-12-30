import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MantenimientoFichaComponent } from './mantenimiento-ficha.component';

describe('MantenimientoFichaComponent', () => {
  let component: MantenimientoFichaComponent;
  let fixture: ComponentFixture<MantenimientoFichaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MantenimientoFichaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MantenimientoFichaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
