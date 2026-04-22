import { Component } from '@angular/core';

@Component({
  selector: 'app-invitation-template02',
  templateUrl: './invitation-template02.component.html',
  styleUrl: './invitation-template02.component.scss'
})
export class InvitationTemplate02Component {
  // Flag to manage the state of the card (open vs closed)
  isOpen = false;

  // Toggle the state when user interacts (clicks or taps)
  toggleCard() {
    this.isOpen = !this.isOpen;
  }
}
