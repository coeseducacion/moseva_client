import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramacionEmssComponent } from './programacion-emss.component';

describe('ProgramacionEmssComponent', () => {
  let component: ProgramacionEmssComponent;
  let fixture: ComponentFixture<ProgramacionEmssComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProgramacionEmssComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgramacionEmssComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
