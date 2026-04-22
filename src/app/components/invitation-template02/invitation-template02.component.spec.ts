import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvitationTemplate02Component } from './invitation-template02.component';

describe('InvitationTemplate02Component', () => {
  let component: InvitationTemplate02Component;
  let fixture: ComponentFixture<InvitationTemplate02Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InvitationTemplate02Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InvitationTemplate02Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
