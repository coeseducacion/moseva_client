import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroActaComponent } from './registro-acta.component';

describe('RegistroActaComponent', () => {
  let component: RegistroActaComponent;
  let fixture: ComponentFixture<RegistroActaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RegistroActaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistroActaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
