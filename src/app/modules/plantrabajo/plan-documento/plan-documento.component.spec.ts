import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanDocumentoComponent } from './plan-documento.component';

describe('PlanDocumentoComponent', () => {
  let component: PlanDocumentoComponent;
  let fixture: ComponentFixture<PlanDocumentoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlanDocumentoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanDocumentoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
