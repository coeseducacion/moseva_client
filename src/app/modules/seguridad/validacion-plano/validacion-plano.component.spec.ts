import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidacionPlanoComponent } from './validacion-plano.component';

describe('ValidacionPlanoComponent', () => {
  let component: ValidacionPlanoComponent;
  let fixture: ComponentFixture<ValidacionPlanoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ValidacionPlanoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ValidacionPlanoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
