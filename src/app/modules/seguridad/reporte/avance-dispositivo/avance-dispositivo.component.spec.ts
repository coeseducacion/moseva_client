import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvanceDispositivoComponent } from './avance-dispositivo.component';

describe('AvanceDispositivoComponent', () => {
  let component: AvanceDispositivoComponent;
  let fixture: ComponentFixture<AvanceDispositivoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AvanceDispositivoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AvanceDispositivoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
