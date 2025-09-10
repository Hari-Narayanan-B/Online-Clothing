import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cards',
  imports: [RouterLink, CommonModule],
  templateUrl: './cards.html',
  styleUrl: './cards.css'
})
export class Cards {

  @Input() card: any={
    title: '',
    description: '',
    images: '',
    price: '',
    id: '',
    discountPercentage: '',
    rating: '',
    warrantyInformation: "",
    shippingInformation: "",
    availabilityStatus: ""
  };
}