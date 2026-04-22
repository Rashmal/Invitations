import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InivitationTemplate07Component } from './invitation-template07.component';

describe('InivitationTemplate07Component', () => {
  let component: InivitationTemplate07Component;
  let fixture: ComponentFixture<InivitationTemplate07Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InivitationTemplate07Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InivitationTemplate07Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
