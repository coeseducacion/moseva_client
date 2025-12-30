import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DispositivoActaModalComponent } from './dispositivo-acta-modal.component';

describe('DispositivoActaModalComponent', () => {
  let component: DispositivoActaModalComponent;
  let fixture: ComponentFixture<DispositivoActaModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DispositivoActaModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DispositivoActaModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
