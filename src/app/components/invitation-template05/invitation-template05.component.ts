import { Component } from '@angular/core';

@Component({
  selector: 'app-invitation-template05',
  templateUrl: './invitation-template05.component.html',
  styleUrl: './invitation-template05.component.scss'
})
export class InvitationTemplate05Component {
  isOpen = false;

  schedule = [
    { time: 'පෙ.ව. 10:00', label: 'මනමාල මහතාගේ පැමිණීම' },
    { time: 'පෙ.ව. 10:45', label: 'පෝරුවේ චාරිත්‍ර' },
    { time: 'ප.ව. 12:00', label: 'ආශිර්වාද හා සන්තුෂ්ඨිය' },
    { time: 'ප.ව. 01:00', label: 'දිවා ආහාරය' },
    { time: 'ප.ව. 02:30', label: 'නර්තන වේදිකාව විවෘත කිරීම' }
  ];

  toggleCard() {
    this.isOpen = !this.isOpen;
  }

  decodeToLegacy(text: string): string {
    const map: any = { 'ර': 'r', 'ශ': 's', 'ම': 'm', 'ල': 'l', '්': '' };
    return text.split('').map(char => map[char] || char).join('');
  }
}
