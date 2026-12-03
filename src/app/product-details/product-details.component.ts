import { Component,input,signal,WritableSignal,inject } from '@angular/core';
import { IProduct } from '../product.model';
import { CurrencyPipe } from '@angular/common';
import { NgClass } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  imports: [CurrencyPipe, NgClass],
  selector: 'bot-product-details',
  styleUrl: './product-details.component.css',
  templateUrl: './product-details.component.html',
})
export class ProductDetailsComponent {
    product = input.required<IProduct>();
    availableInventory : WritableSignal<number>= signal(3);
    private cart: CartService = inject(CartService);
 
  getImageUrl(product: IProduct) : string
  {
    return '/images/robot-parts/'+product.imageName
  }
  addToCart(product: IProduct, event: MouseEvent) : void  {
    this.cart.addToCart(product);
    setTimeout(()=> this.availableInventory.update(p=>p-1), 100);
    // product.name += '(Added to Cart)'
    console.log(event);
  }
  getPriceClasses() {
    return {strikethrough: this.product().discount > 0}
  }

}
