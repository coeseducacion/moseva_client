import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeguridadMetasFisicasComponent } from './seguridad-metas-fisicas.component';

describe('SeguridadMetasFisicasComponent', () => {
  let component: SeguridadMetasFisicasComponent;
  let fixture: ComponentFixture<SeguridadMetasFisicasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SeguridadMetasFisicasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SeguridadMetasFisicasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
