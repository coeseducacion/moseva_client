import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KitsUgelComponent } from './kits-ugel.component';

describe('KitsUgelComponent', () => {
  let component: KitsUgelComponent;
  let fixture: ComponentFixture<KitsUgelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ KitsUgelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KitsUgelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
