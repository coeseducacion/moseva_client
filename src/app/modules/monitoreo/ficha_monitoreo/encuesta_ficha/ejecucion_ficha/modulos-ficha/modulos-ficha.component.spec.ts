import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModulosFichaComponent } from './modulos-ficha.component';

describe('ModulosFichaComponent', () => {
  let component: ModulosFichaComponent;
  let fixture: ComponentFixture<ModulosFichaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModulosFichaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModulosFichaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
