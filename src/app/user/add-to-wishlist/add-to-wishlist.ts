import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-add-to-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './add-to-wishlist.html',
  styleUrl: './add-to-wishlist.css'
})
export class AddToWishlist {
  wishlist: any[] = [];

  constructor() {
    const saved = localStorage.getItem('myWishlist');
    if (saved) this.wishlist = JSON.parse(saved);
  }

  removeItem(index: number) {
    this.wishlist.splice(index, 1);
    localStorage.setItem('myWishlist', JSON.stringify(this.wishlist));
  }

  clearAll() {
    this.wishlist = [];
    localStorage.setItem('myWishlist', JSON.stringify(this.wishlist));
  }

  moveToCart(item: any) {
    alert(item.name + ' Cart madhe gela! 🛒');
    const index = this.wishlist.findIndex(p => p.name === item.name);
    this.removeItem(index);
  }
}