import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EjecucionEmssComponent } from './ejecucion-emss.component';

describe('EjecucionEmssComponent', () => {
  let component: EjecucionEmssComponent;
  let fixture: ComponentFixture<EjecucionEmssComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EjecucionEmssComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EjecucionEmssComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
