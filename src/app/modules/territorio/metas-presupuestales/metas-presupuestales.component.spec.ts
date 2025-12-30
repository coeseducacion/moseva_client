import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MetasPresupuestalesComponent } from './metas-presupuestales.component';

describe('MetasPresupuestalesComponent', () => {
  let component: MetasPresupuestalesComponent;
  let fixture: ComponentFixture<MetasPresupuestalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MetasPresupuestalesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MetasPresupuestalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
