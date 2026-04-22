import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvitationTemplate05Component } from './invitation-template05.component';

describe('InvitationTemplate05Component', () => {
  let component: InvitationTemplate05Component;
  let fixture: ComponentFixture<InvitationTemplate05Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InvitationTemplate05Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InvitationTemplate05Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
