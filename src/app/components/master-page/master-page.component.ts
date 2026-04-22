import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-master-page',
  templateUrl: './master-page.component.html',
  styleUrl: './master-page.component.scss'
})
export class MasterPageComponent {

  productId: number | null = 2;

  constructor(private route: ActivatedRoute) {

  }

  ngOnInit() {
    // Use snapshot for a one-time read
    const id = this.route.snapshot.paramMap.get('id');

    // Use observable if the user stays on the page but the ID changes
    this.route.paramMap.subscribe(params => {
      this.productId = +params.get('id')!;
    });
  }
}
