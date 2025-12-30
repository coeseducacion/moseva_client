import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DispositivoCommentModalComponent } from './dispositivo-comment-modal.component';

describe('DispositivoCommentModalComponent', () => {
  let component: DispositivoCommentModalComponent;
  let fixture: ComponentFixture<DispositivoCommentModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DispositivoCommentModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DispositivoCommentModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
