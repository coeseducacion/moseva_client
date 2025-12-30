import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AprobacionDispositivoComponent } from './aprobacion-dispositivo.component';

describe('AprobacionDispositivoComponent', () => {
  let component: AprobacionDispositivoComponent;
  let fixture: ComponentFixture<AprobacionDispositivoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AprobacionDispositivoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AprobacionDispositivoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
