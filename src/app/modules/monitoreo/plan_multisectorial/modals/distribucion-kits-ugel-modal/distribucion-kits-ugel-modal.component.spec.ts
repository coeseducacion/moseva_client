import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DistribucionKitsUgelModalComponent } from './distribucion-kits-ugel-modal.component';

describe('DistribucionKitsUgelModalComponent', () => {
  let component: DistribucionKitsUgelModalComponent;
  let fixture: ComponentFixture<DistribucionKitsUgelModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DistribucionKitsUgelModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DistribucionKitsUgelModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
