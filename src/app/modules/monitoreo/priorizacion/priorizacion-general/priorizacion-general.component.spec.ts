import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriorizacionGeneralComponent } from './priorizacion-general.component';

describe('PriorizacionGeneralComponent', () => {
  let component: PriorizacionGeneralComponent;
  let fixture: ComponentFixture<PriorizacionGeneralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PriorizacionGeneralComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PriorizacionGeneralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
