import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModulosMetasFisicasComponent } from './modulos-metas-fisicas.component';

describe('ModulosMetasFisicasComponent', () => {
  let component: ModulosMetasFisicasComponent;
  let fixture: ComponentFixture<ModulosMetasFisicasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModulosMetasFisicasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModulosMetasFisicasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
