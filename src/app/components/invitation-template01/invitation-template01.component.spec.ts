import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvitationTemplate01Component } from './invitation-template01.component';

describe('InvitationTemplate01Component', () => {
  let component: InvitationTemplate01Component;
  let fixture: ComponentFixture<InvitationTemplate01Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InvitationTemplate01Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InvitationTemplate01Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
