import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramaPriorizacionComponent } from './programa-priorizacion.component';

describe('ProgramaPriorizacionComponent', () => {
  let component: ProgramaPriorizacionComponent;
  let fixture: ComponentFixture<ProgramaPriorizacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProgramaPriorizacionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgramaPriorizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
