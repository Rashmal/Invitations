import { Component } from '@angular/core';

@Component({
  selector: 'app-invitation-template03',
  templateUrl: './invitation-template03.component.html',
  styleUrl: './invitation-template03.component.scss'
})
export class InvitationTemplate03Component {
  isSolved = false;

  solve() {
    this.isSolved = !this.isSolved
  }
}