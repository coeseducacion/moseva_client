import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AprobacionComisionadoComponent } from './aprobacion-comisionado.component';

describe('AprobacionComisionadoComponent', () => {
  let component: AprobacionComisionadoComponent;
  let fixture: ComponentFixture<AprobacionComisionadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AprobacionComisionadoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AprobacionComisionadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
