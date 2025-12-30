import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaniaMetasFisicasComponent } from './campania-metas-fisicas.component';

describe('CampaniaMetasFisicasComponent', () => {
  let component: CampaniaMetasFisicasComponent;
  let fixture: ComponentFixture<CampaniaMetasFisicasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampaniaMetasFisicasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaniaMetasFisicasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
