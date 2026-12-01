import { Component } from '@angular/core';
import { IProduct } from '../product.model';
import { CartItemComponent } from '../cart-item/cart-item.component';
import allProucts from '../products.json';

@Component({
  imports: [CartItemComponent],
  selector: 'bot-cart',
  styleUrl: './cart.component.css',
  templateUrl: './cart.component.html',
})
export class CartComponent {
  cartItems : IProduct[] = [allProucts[2],allProucts[4]];
}
