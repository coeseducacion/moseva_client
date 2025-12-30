import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministracionFichaComponent } from './administracion-ficha.component';

describe('AdministracionFichaComponent', () => {
  let component: AdministracionFichaComponent;
  let fixture: ComponentFixture<AdministracionFichaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdministracionFichaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdministracionFichaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
