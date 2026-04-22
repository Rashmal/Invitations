import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvitationTemplate03Component } from './invitation-template03.component';

describe('InvitationTemplate03Component', () => {
  let component: InvitationTemplate03Component;
  let fixture: ComponentFixture<InvitationTemplate03Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InvitationTemplate03Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InvitationTemplate03Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
