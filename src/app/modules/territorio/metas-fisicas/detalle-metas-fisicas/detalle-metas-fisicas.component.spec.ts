import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleMetasFisicasComponent } from './detalle-metas-fisicas.component';

describe('DetalleMetasFisicasComponent', () => {
  let component: DetalleMetasFisicasComponent;
  let fixture: ComponentFixture<DetalleMetasFisicasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DetalleMetasFisicasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleMetasFisicasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
