import { Service } from '@angular/core';
import {IProduct} from './product.model';
import allProducts from './products.json'

@Service()
export class ProductsService {
    getProducts() : IProduct[] {
        return allProducts;
    }

}
