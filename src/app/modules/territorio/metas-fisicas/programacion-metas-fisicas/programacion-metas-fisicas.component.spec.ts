import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramacionMetasFisicasComponent } from './programacion-metas-fisicas.component';

describe('ProgramacionMetasFisicasComponent', () => {
  let component: ProgramacionMetasFisicasComponent;
  let fixture: ComponentFixture<ProgramacionMetasFisicasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProgramacionMetasFisicasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgramacionMetasFisicasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
