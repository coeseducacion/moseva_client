import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailActaDispositivoComponent } from './detail-acta-dispositivo.component';

describe('DetailActaDispositivoComponent', () => {
  let component: DetailActaDispositivoComponent;
  let fixture: ComponentFixture<DetailActaDispositivoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DetailActaDispositivoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailActaDispositivoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
