import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeriodoReporteComponent } from './periodo-reporte.component';

describe('PeriodoReporteComponent', () => {
  let component: PeriodoReporteComponent;
  let fixture: ComponentFixture<PeriodoReporteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PeriodoReporteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PeriodoReporteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
