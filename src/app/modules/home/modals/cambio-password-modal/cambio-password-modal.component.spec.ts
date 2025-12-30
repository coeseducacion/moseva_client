import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CambioPasswordModalComponent } from './cambio-password-modal.component';

describe('CambioPasswordModalComponent', () => {
  let component: CambioPasswordModalComponent;
  let fixture: ComponentFixture<CambioPasswordModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CambioPasswordModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CambioPasswordModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
