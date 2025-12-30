import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaFichaMonitoreoComponent } from './lista-ficha-monitoreo.component';

describe('ListaFichaMonitoreoComponent', () => {
  let component: ListaFichaMonitoreoComponent;
  let fixture: ComponentFixture<ListaFichaMonitoreoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListaFichaMonitoreoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaFichaMonitoreoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
