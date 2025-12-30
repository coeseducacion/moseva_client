import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DistribucionKitsComponent } from './distribucion-kits.component';

describe('DistribucionKitsComponent', () => {
  let component: DistribucionKitsComponent;
  let fixture: ComponentFixture<DistribucionKitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DistribucionKitsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DistribucionKitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
