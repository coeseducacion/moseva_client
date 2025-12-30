import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevisionPriorizacionComponent } from './revision-priorizacion.component';

describe('RevisionPriorizacionComponent', () => {
  let component: RevisionPriorizacionComponent;
  let fixture: ComponentFixture<RevisionPriorizacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RevisionPriorizacionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RevisionPriorizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
