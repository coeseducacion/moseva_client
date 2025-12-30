import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MetasFisicasKitsComponent } from './metas-fisicas-kits.component';

describe('MetasFisicasKitsComponent', () => {
  let component: MetasFisicasKitsComponent;
  let fixture: ComponentFixture<MetasFisicasKitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MetasFisicasKitsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MetasFisicasKitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
