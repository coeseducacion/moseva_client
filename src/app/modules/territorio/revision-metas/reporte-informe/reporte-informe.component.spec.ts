import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteInformeComponent } from './reporte-informe.component';

describe('ReporteInformeComponent', () => {
  let component: ReporteInformeComponent;
  let fixture: ComponentFixture<ReporteInformeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReporteInformeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReporteInformeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
