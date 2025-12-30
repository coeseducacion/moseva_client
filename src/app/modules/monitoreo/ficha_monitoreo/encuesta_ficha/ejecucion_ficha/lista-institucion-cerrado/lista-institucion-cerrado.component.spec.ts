import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaInstitucionCerradoComponent } from './lista-institucion-cerrado.component';

describe('ListaInstitucionCerradoComponent', () => {
  let component: ListaInstitucionCerradoComponent;
  let fixture: ComponentFixture<ListaInstitucionCerradoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListaInstitucionCerradoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaInstitucionCerradoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
