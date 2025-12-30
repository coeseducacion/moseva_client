import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatosGeneralesModalComponent } from './datos-generales-modal.component';

describe('DatosGeneralesModalComponent', () => {
  let component: DatosGeneralesModalComponent;
  let fixture: ComponentFixture<DatosGeneralesModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DatosGeneralesModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DatosGeneralesModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
