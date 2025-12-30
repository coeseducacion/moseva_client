import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapacitacionMetasFisicasComponent } from './capacitacion-metas-fisicas.component';

describe('CapacitacionMetasFisicasComponent', () => {
  let component: CapacitacionMetasFisicasComponent;
  let fixture: ComponentFixture<CapacitacionMetasFisicasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CapacitacionMetasFisicasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CapacitacionMetasFisicasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
