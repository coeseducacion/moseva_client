import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteListaCotejoComponent } from './reporte-lista-cotejo.component';

describe('ReporteListaCotejoComponent', () => {
  let component: ReporteListaCotejoComponent;
  let fixture: ComponentFixture<ReporteListaCotejoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReporteListaCotejoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReporteListaCotejoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
