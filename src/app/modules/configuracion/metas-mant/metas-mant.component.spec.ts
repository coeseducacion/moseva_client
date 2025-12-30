import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MetasMantComponent } from './metas-mant.component';

describe('MetasMantComponent', () => {
  let component: MetasMantComponent;
  let fixture: ComponentFixture<MetasMantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MetasMantComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MetasMantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
