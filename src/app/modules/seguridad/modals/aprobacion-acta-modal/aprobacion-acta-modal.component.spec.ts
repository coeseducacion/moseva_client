import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AprobacionActaModalComponent } from './aprobacion-acta-modal.component';

describe('AprobacionActaModalComponent', () => {
  let component: AprobacionActaModalComponent;
  let fixture: ComponentFixture<AprobacionActaModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AprobacionActaModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AprobacionActaModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
