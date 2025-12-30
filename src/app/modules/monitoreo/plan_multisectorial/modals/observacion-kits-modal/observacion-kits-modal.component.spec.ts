import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObservacionKitsModalComponent } from './observacion-kits-modal.component';

describe('ObservacionKitsModalComponent', () => {
  let component: ObservacionKitsModalComponent;
  let fixture: ComponentFixture<ObservacionKitsModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ObservacionKitsModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ObservacionKitsModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
