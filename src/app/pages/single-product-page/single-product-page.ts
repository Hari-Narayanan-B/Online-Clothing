import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../../api';

@Component({
  selector: 'app-single-product-page',
  imports: [],
  templateUrl: './single-product-page.html',
  styleUrl: './single-product-page.css'
})
export class SingleProductPage {
  product: any;

  constructor(private api: Api, private route: ActivatedRoute) {}

  async ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.product = await this.api.getProduct(id);
  }
}