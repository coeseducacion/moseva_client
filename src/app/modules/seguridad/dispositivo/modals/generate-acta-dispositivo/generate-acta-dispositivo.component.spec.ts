import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateActaDispositivoComponent } from './generate-acta-dispositivo.component';

describe('GenerateActaDispositivoComponent', () => {
  let component: GenerateActaDispositivoComponent;
  let fixture: ComponentFixture<GenerateActaDispositivoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GenerateActaDispositivoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenerateActaDispositivoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
