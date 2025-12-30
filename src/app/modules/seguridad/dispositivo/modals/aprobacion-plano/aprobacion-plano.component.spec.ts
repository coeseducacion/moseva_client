import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AprobacionPlanoComponent } from './aprobacion-plano.component';

describe('AprobacionPlanoComponent', () => {
  let component: AprobacionPlanoComponent;
  let fixture: ComponentFixture<AprobacionPlanoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AprobacionPlanoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AprobacionPlanoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
