import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaPriorizacionComponent } from './lista-priorizacion.component';

describe('ListaPriorizacionComponent', () => {
  let component: ListaPriorizacionComponent;
  let fixture: ComponentFixture<ListaPriorizacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListaPriorizacionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaPriorizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
