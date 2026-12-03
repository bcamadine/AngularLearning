import { Component,input,signal,WritableSignal,inject } from '@angular/core';
import { IProduct } from '../product.model';
import { CurrencyPipe } from '@angular/common';
import { NgClass } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  imports: [CurrencyPipe, NgClass],
  selector: 'bot-cart-item',
  styleUrl: './cart-item.component.css',
  templateUrl: './cart-item.component.html',
})
export class CartItemComponent {
  private cartService : CartService = inject(CartService);
  product = input.required<IProduct>();

 
  getImageUrl(product: IProduct) : string
  {
    return '/images/robot-parts/'+product.imageName
  }
  removeFromCart() : void  {
    this.cartService.removeFromCart(this.product());
  }
  getPriceClasses() {
    return {strikethrough: this.product().discount > 0}
  }

}
