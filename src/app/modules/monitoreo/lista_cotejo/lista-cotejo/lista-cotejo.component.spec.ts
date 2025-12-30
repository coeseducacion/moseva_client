import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaCotejoComponent } from './lista-cotejo.component';

describe('ListaCotejoComponent', () => {
  let component: ListaCotejoComponent;
  let fixture: ComponentFixture<ListaCotejoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListaCotejoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaCotejoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
