import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EjecutadoSeguridadMetasFisicasComponent } from './ejecutado-seguridad-metas-fisicas.component';

describe('EjecutadoSeguridadMetasFisicasComponent', () => {
  let component: EjecutadoSeguridadMetasFisicasComponent;
  let fixture: ComponentFixture<EjecutadoSeguridadMetasFisicasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EjecutadoSeguridadMetasFisicasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EjecutadoSeguridadMetasFisicasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
