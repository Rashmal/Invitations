import { Component } from '@angular/core';

@Component({
  selector: 'app-invitation-template06',
  templateUrl: './invitation-template06.component.html',
  styleUrl: './invitation-template06.component.scss'
})
export class InvitationTemplate06Component {
  isOpen = false;

  toggleCard() {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      // Small delay to allow animation before enabling scroll view
      setTimeout(() => {
        const element = document.getElementById('details-start');
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 1200);
    }
  }
}
