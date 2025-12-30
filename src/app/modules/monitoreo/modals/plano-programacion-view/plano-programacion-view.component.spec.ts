import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanoProgramacionViewComponent } from './plano-programacion-view.component';

describe('PlanoProgramacionViewComponent', () => {
  let component: PlanoProgramacionViewComponent;
  let fixture: ComponentFixture<PlanoProgramacionViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlanoProgramacionViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanoProgramacionViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
