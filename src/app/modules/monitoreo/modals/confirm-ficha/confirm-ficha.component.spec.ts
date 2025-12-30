import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmFichaComponent } from './confirm-ficha.component';

describe('ConfirmFichaComponent', () => {
  let component: ConfirmFichaComponent;
  let fixture: ComponentFixture<ConfirmFichaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfirmFichaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfirmFichaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
