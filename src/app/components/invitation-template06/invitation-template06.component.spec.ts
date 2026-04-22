import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvitationTemplate06Component } from './invitation-template06.component';

describe('InvitationTemplate06Component', () => {
  let component: InvitationTemplate06Component;
  let fixture: ComponentFixture<InvitationTemplate06Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InvitationTemplate06Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InvitationTemplate06Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
