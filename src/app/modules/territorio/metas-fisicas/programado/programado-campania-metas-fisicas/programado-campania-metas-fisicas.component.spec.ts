import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramadoCampaniaMetasFisicasComponent } from './programado-campania-metas-fisicas.component';

describe('ProgramadoCampaniaMetasFisicasComponent', () => {
  let component: ProgramadoCampaniaMetasFisicasComponent;
  let fixture: ComponentFixture<ProgramadoCampaniaMetasFisicasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProgramadoCampaniaMetasFisicasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgramadoCampaniaMetasFisicasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
