import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SincronizarMefComponent } from './sincronizar-mef.component';

describe('SincronizarMefComponent', () => {
  let component: SincronizarMefComponent;
  let fixture: ComponentFixture<SincronizarMefComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SincronizarMefComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SincronizarMefComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
