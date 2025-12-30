import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardPriorizacionComponent } from './dashboard-priorizacion.component';

describe('DashboardPriorizacionComponent', () => {
  let component: DashboardPriorizacionComponent;
  let fixture: ComponentFixture<DashboardPriorizacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DashboardPriorizacionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardPriorizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
