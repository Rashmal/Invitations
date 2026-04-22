import { Component } from '@angular/core';

@Component({
  selector: 'app-invitation-template04',
  templateUrl: './invitation-template04.component.html',
  styleUrl: './invitation-template04.component.scss'
})
export class InvitationTemplate04Component {
  isOpen = false;

  toggleCard() {
    this.isOpen = !this.isOpen;
  }
}
