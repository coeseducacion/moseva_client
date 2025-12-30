import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MetasFisicasComponent } from './metas-fisicas.component';

describe('MetasFisicasComponent', () => {
  let component: MetasFisicasComponent;
  let fixture: ComponentFixture<MetasFisicasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MetasFisicasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MetasFisicasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
