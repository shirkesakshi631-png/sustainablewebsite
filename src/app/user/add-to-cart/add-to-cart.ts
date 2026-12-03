import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-add-to-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './add-to-cart.html',
  styleUrl: './add-to-cart.css'
})
export class AddToCart {

  cart = [
    { name: 'Bamboo Toothbrush Set', cat: 'Bamboo', price: 499, img: '🧴', qty: 1 },
    { name: 'Jute Shopping Bag', cat: 'Jute Bags', price: 349, img: '🛍️', qty: 2 },
    { name: 'Natural Neem Soap', cat: 'Personal Care', price: 199, img: '🧼', qty: 1 },
  ];

  getCount() {
    return this.cart.reduce((sum, p) => sum + p.qty, 0);
  }

  getTotal() {
    return this.cart.reduce((sum, p) => sum + (p.price * p.qty), 0);
  }

  updateQty(index: number, change: number) {
    this.cart[index].qty += change;
    if (this.cart[index].qty <= 0) {
      this.removeItem(index);
    }
  }

  removeItem(index: number) {
    this.cart.splice(index, 1);
  }

  clearCart() {
    this.cart = [];
  }
}