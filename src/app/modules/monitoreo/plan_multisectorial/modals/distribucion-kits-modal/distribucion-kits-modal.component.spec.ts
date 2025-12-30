import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DistribucionKitsModalComponent } from './distribucion-kits-modal.component';

describe('DistribucionKitsModalComponent', () => {
  let component: DistribucionKitsModalComponent;
  let fixture: ComponentFixture<DistribucionKitsModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DistribucionKitsModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DistribucionKitsModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
