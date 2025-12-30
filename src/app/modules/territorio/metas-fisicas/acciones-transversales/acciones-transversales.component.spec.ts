import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccionesTransversalesComponent } from './acciones-transversales.component';

describe('AccionesTransversalesComponent', () => {
  let component: AccionesTransversalesComponent;
  let fixture: ComponentFixture<AccionesTransversalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccionesTransversalesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccionesTransversalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
