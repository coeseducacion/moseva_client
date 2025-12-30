import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CogiredePlanesComponent } from './cogirede-planes.component';

describe('CogiredePlanesComponent', () => {
  let component: CogiredePlanesComponent;
  let fixture: ComponentFixture<CogiredePlanesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CogiredePlanesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CogiredePlanesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
