import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewProgramacionEjecucionComponent } from './view-programacion-ejecucion.component';

describe('ViewProgramacionEjecucionComponent', () => {
  let component: ViewProgramacionEjecucionComponent;
  let fixture: ComponentFixture<ViewProgramacionEjecucionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewProgramacionEjecucionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewProgramacionEjecucionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
