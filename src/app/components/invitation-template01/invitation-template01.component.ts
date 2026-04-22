import { Component } from '@angular/core';

@Component({
  selector: 'app-invitation-template01',
  templateUrl: './invitation-template01.component.html',
  styleUrl: './invitation-template01.component.scss'
})
export class InvitationTemplate01Component {
  isOpen = false;
  butterflies: any[] = [];

  openCard() {
    this.isOpen = !this.isOpen;

    // Generate 12 butterflies with random paths
    this.butterflies = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      style: {
        '--x': `${Math.random() * 600 - 300}px`, // Random horizontal spread
        '--y': `${-Math.random() * 500 - 100}px`, // Random upward flight
        '--rot': `${Math.random() * 360}deg`,    // Random rotation
        '--delay': `${Math.random() * 0.5}s`     // Staggered start
      }
    }));
  }
}