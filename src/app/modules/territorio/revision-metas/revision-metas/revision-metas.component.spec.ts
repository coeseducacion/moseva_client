import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevisionMetasComponent } from './revision-metas.component';

describe('RevisionMetasComponent', () => {
  let component: RevisionMetasComponent;
  let fixture: ComponentFixture<RevisionMetasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RevisionMetasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RevisionMetasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
