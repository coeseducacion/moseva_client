import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaInstitucionModalComponent } from './lista-institucion-modal.component';

describe('ListaInstitucionModalComponent', () => {
  let component: ListaInstitucionModalComponent;
  let fixture: ComponentFixture<ListaInstitucionModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListaInstitucionModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaInstitucionModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
