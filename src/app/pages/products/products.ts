import { Component } from '@angular/core';
import { Cards } from './cards/cards';
import { Api } from '../../api';

@Component({
  selector: 'app-product',
  imports: [Cards],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Product {
  
  item: any[] = [];

  constructor(private api: Api) {}

  async ngOnInit() {
    const result = await this.api.getClothingProductsCombined();
    this.item = result;
  }
}