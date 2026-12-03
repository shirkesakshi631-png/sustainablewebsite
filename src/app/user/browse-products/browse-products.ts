import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-browse-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './browse-products.html',
  styleUrl: './browse-products.css'
})
export class BrowseProducts {
  searchText = '';
  selectedCategory = 'All';
  sortBy = 'Featured';
  cartCount = 0;
  wishlist: number[] = [];

  products = [
    { id: 1, name: 'Stainless Steel Water Bottle 1L', category: 'Bottles', price: 499, oldPrice: 799, rating: 4.8, reviews: 124, image: 'assets/https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80', tag: 'Bestseller', stock: 'In Stock' },
    { id: 2, name: 'Cotton Canvas Tote Bag', category: 'Bags', price: 299, oldPrice: 499, rating: 4.7, reviews: 98, image: 'assets/totebag.jpg', tag: 'Eco Friendly', stock: 'In Stock' },
    { id: 3, name: 'Bamboo Toothbrush - Pack of 4', category: 'Personal Care', price: 149, oldPrice: 249, rating: 4.5, reviews: 76, image: 'assets/https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=600&q=80', tag: 'New', stock: 'In Stock' },
    { id: 4, name: 'Glass Water Bottle with Sleeve', category: 'Bottles', price: 399, oldPrice: 599, rating: 4.9, reviews: 210, image: 'assets/https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600&q=80', tag: 'Premium', stock: 'In Stock' },
    { id: 5, name: 'Kitchen Set', category: 'Kitchen', price: 199, oldPrice: 299, rating: 4.6, reviews: 65, image: 'assets/kitchenset.jpg', tag: '', stock: 'In Stock' },
    { id: 6, name: 'Wooden Hair Comb - Neem Wood', category: 'Personal Care', price: 249, oldPrice: 349, rating: 4.4, reviews: 54, image: 'assets/comb.jpg', tag: '', stock: 'Only 3 left' },
    { id: 7, name: 'Veggie Basket', category: 'Kitchen', price: 599, oldPrice: 899, rating: 4.8, reviews: 143, image: 'assets/https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80', tag: 'Bestseller', stock: 'In Stock' },
    { id: 8, name: 'Jute Shopping Bag - Large', category: 'Bags', price: 349, oldPrice: 549, rating: 4.7, reviews: 89, image: 'assets/https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80', tag: 'New', stock: 'In Stock' },
    { id: 9, name: 'Baby Grooming kit', category: 'Personal Care', price: 399, oldPrice: 599, rating: 4.6, reviews: 112, image: 'assets/babykit.jpg', tag: '', stock: 'In Stock' },
    { id: 10, name: 'Ceramic Coffee Mug 350ml', category: 'Kitchen', price: 449, oldPrice: 649, rating: 4.9, reviews: 167, image: 'assets/mug.jpg', tag: 'Premium', stock: 'In Stock' },
    { id: 11, name: 'Tote Bag Set', category: 'Bags', price: 279, oldPrice: 399, rating: 4.5, reviews: 71, image: 'assets/stylish.jpg', tag: '', stock: 'In Stock' },
    { id: 12, name: 'Organic Towel', category: 'Bottles', price: 899, oldPrice: 1299, rating: 5.0, reviews: 230, image: 'assets/towel.jpg', tag: 'Premium', stock: 'Only 2 left' },
  ];

  get filteredProducts() {
    let list = this.products.filter(p => {
      const match = p.name.toLowerCase().includes(this.searchText.toLowerCase());
      if (this.selectedCategory === 'All') return match;
      return match && p.category === this.selectedCategory;
    });

    if (this.sortBy === 'Price: Low to High') list = [...list].sort((a, b) => a.price - b.price);
    if (this.sortBy === 'Price: High to Low') list = [...list].sort((a, b) => b.price - a.price);
    if (this.sortBy === 'Top Rated') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }

  get categories() {
    return ['All', 'Bottles', 'Bags', 'Kitchen', 'Personal Care'];
  }

  addToCart(p: any) {
    this.cartCount++;
    alert(p.name + ' added to cart');
  }

  buyNow(p: any) {
    alert('Proceed to checkout: ' + p.name);
  }

  toggleWishlist(id: number) {
    if (this.wishlist.includes(id)) {
      this.wishlist = this.wishlist.filter(i => i !== id);
    } else {
      this.wishlist.push(id);
    }
  }

  getDiscount(p: any) {
    return Math.round((1 - p.price / p.oldPrice) * 100);
  }
}