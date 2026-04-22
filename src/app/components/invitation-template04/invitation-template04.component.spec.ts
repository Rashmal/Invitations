import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvitationTemplate04Component } from './invitation-template04.component';

describe('InvitationTemplate04Component', () => {
  let component: InvitationTemplate04Component;
  let fixture: ComponentFixture<InvitationTemplate04Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InvitationTemplate04Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InvitationTemplate04Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
