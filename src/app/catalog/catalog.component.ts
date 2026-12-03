import { Component, inject } from '@angular/core';
import { ProductDetailsComponent } from '../product-details/product-details.component';
import {IProduct} from '../product.model';
import { ProductsService } from '../products.service';

@Component({
  imports: [ProductDetailsComponent],
  selector: 'bot-catalog',
  styleUrl: './catalog.component.css',
  templateUrl: './catalog.component.html',
})
export class CatalogComponent {
  private productService = inject(ProductsService)
  products : IProduct[] = this.productService.getProducts();
}
