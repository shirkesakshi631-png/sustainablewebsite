import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-categories',
  imports: [CommonModule, RouterModule],
  templateUrl: './product-categories.html',
  styleUrl: './product-categories.css'
})
export class ProductCategories {
  fallback = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600';
  onImgError(e: any) { e.target.src = this.fallback; }

  categories = [
    {
      name: 'Personal Care', icon: '🧴', desc: 'Skin, Hair & Daily Care - Chemical Free',
      color: '#ff6b9d',
      products: [
        { name: 'Bamboo Toothbrush - Pack of 4', price: 'Rs.199', old: 'Rs.299', rating: '4.9', image: 'assets/https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=600' },
        { name: 'Handmade Natural Soap', price: 'Rs.249', old: 'Rs.399', rating: '5.0', image: 'assets/soap.jpg' },
        { name: 'Organic Face Serum', price: 'Rs.299', old: 'Rs.399', rating: '4.8', image: 'assets/serum.jpg' }
      ]
    },
    {
      name: 'Home Essentials', icon: '🏠', desc: 'Cleaning & Home Care - Safe For Family',
      color: '#2a9d8f',
      products: [
        { name: 'Natural Home Cleaning Kit', price: 'Rs.299', old: 'Rs.449', rating: '4.8', image: 'assets/cleaning.jpg' },
        { name: 'Soy Wax Scented Candle', price: 'Rs.399', old: 'Rs.599', rating: '4.9', image: 'assets/https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=600' },
        { name: 'Eco Cleaning Cloths - Pack of 5', price: 'Rs.199', old: 'Rs.299', rating: '4.9', image: 'assets/cloth.jpg' }
      ]
    },
    {
      name: 'Organic Food', icon: '🥗', desc: 'Farm Fresh - No Chemicals, Pure Taste',
      color: '#e76f51',
      products: [
        { name: 'Wild Forest Honey - 500g', price: 'Rs.299', old: 'Rs.399', rating: '4.9', image: 'assets/honey.jpg' },
        { name: 'Organic Brown Rice - 2kg', price: 'Rs.249', old: 'Rs.349', rating: '4.9', image: 'assets/https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600' },
        { name: 'Herbal Green Tea - 100g', price: 'Rs.199', old: 'Rs.279', rating: '4.8', image: 'assets/https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600' }
      ]
    },
    {
      name: 'Daily Needs', icon: '🛍️', desc: 'Bottle, Bag & Daily Use - Plastic Free',
      color: '#3a86ff',
      products: [
        { name: 'Steel Water Bottle - 1L', price: 'Rs.499', old: 'Rs.799', rating: '4.9', image: 'assets/https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600' },
        { name: 'Cotton Tote Bag', price: 'Rs.199', old: 'Rs.299', rating: '4.9', image: 'assets/totebag.jpg' },
        { name: 'Fresh Organic Vegetables Basket', price: 'Rs.179', old: 'Rs.249', rating: '4.8', image: 'assets/https://images.unsplash.com/photo-1542838132-92c53300491e?w=600' }
      ]
    },
    {
      name: 'Kitchen', icon: '🍳', desc: 'Cooking With Nature - Wood & Healthy Food',
      color: '#ff9f1c',
      products: [
        { name: 'Wooden Cooking Set', price: 'Rs.299', old: 'Rs.449', rating: '4.8', image: 'assets/kitchenset.jpg' },
        { name: 'Healthy Food Bowl', price: 'Rs.349', old: 'Rs.499', rating: '4.7', image: 'assets/https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600' },
        { name: 'Fresh Salad Bowl', price: 'Rs.249', old: 'Rs.349', rating: '4.9', image: 'assets/https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600' }
      ]
    },
    {
      name: 'Fashion', icon: '👗', desc: 'Organic Cotton & Handloom - Comfortable',
      color: '#7209b7',
      products: [
        { name: 'Organic Cotton T-Shirt', price: 'Rs.599', old: 'Rs.899', rating: '4.8', image: 'assets/tshirt.jpg' },
        { name: 'Handloom Cotton Kurti', price: 'Rs.799', old: 'Rs.1199', rating: '4.9', image: 'assets/kurti.jpg' },
        { name: 'Stylish Handbag', price: 'Rs.449', old: 'Rs.649', rating: '4.7', image: 'assets/stylish.jpg' }
      ]
    },
    {
      name: 'Baby Care', icon: '👶', desc: 'Soft & Safe For Your Little One',
      color: '#4cc9f0',
      products: [
        { name: 'Baby Care Kit', price: 'Rs.249', old: 'Rs.349', rating: '4.9', image: 'assets/babykit.jpg' },
        { name: 'Baby Skin Lotion', price: 'Rs.299', old: 'Rs.399', rating: '4.8', image: 'assets/babylotion.jpg' },
        { name: 'Soft Cotton Baby Blanket', price: 'Rs.499', old: 'Rs.699', rating: '4.9', image: 'assets/babyblanket.jpg' }
      ]
    },
    {
      name: 'Garden & Plants', icon: '🌿', desc: 'Grow Your Own Green Corner',
      color: '#2e7d32',
      products: [
        { name: 'Indoor Plants With Stand', price: 'Rs.599', old: 'Rs.899', rating: '4.8', image: 'assets/stand.jpg' },
        { name: 'Garden Seeds Kit', price: 'Rs.299', old: 'Rs.449', rating: '4.9', image: 'assets/https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600' },
        { name: 'Garden Plant Pots', price: 'Rs.349', old: 'Rs.499', rating: '4.7', image: 'assets/pot.jpg' }
      ]
    }
  ];
}