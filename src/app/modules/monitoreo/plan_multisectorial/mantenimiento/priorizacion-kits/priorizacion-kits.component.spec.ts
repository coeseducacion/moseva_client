import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriorizacionKitsComponent } from './priorizacion-kits.component';

describe('PriorizacionKitsComponent', () => {
  let component: PriorizacionKitsComponent;
  let fixture: ComponentFixture<PriorizacionKitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PriorizacionKitsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PriorizacionKitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
