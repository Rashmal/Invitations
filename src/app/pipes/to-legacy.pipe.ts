import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'toLegacy',
  pure: true
})
export class ToLegacyPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return value;

    let text = value;

    // 1. High-Priority Ligatures (Exact matches for Tharu Maya)
    text = text.replace(/ශ්‍රී/g, 'Y%S');
    text = text.replace(/මංග/g, 'ux'); // Combined 'Ma+Bindu+Ga'
    text = text.replace(/මංගලම්/g, 'ux.,ï');
    text = text.replace(/මංගල්‍යයට/g, 'ux.,Hhg');
    text = text.replace(/මංගල්‍යයේ/g, 'ux.,Hfhys');


    // 2. Complex Vowel Swaps (Handle 'Su' and 'Bu')
    // For 'සුබ' (Suba) -> 'iqu'
    text = text.replace(/සු/g, 'iq');
    text = text.replace(/බු/g, 'nq');

    // 3. Kombuwa Flip (The 'f' flag)
    text = text.replace(/([ක-ෆ])ෙ/g, 'f$1');
    text = text.replace(/([ක-ෆ])ේ/g, 'f$1d');
    text = text.replace(/([ක-ෆ])ො/g, 'f$1da');
    text = text.replace(/([ක-ෆ])ෝ/g, 'f$1da');

    // 4. Character Map
    const map: { [key: string]: string } = {
      'ස': 'i',
      'බ': 'n',
      'ම': 'u',
      'ල': '.',
      'ව': 'j',
      'න': 'k',
      'ත': ';',
      'ක': 'l',
      'ග': 'u',
      'හ': 'y',
      'ද': 'o',
      'ර': 'r',
      'ා': 'd',
      'ි': 's',
      'ී': 'S',
      'ු': 'q',
      '්': 'ï', // This matches the successful hal-kireema in your screenshot
      'ං': 'x',
      ' ': ' '
    };

    // 5. Word-specific overrides for perfect rendering
    text = text.replace(/ලම්/g, '.ï');

    return text
      .split('')
      .map(ch => map[ch] ?? ch)
      .join('');
  }
}