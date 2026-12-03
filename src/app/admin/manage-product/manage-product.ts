import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-product.html',
  styleUrl: './manage-product.css'
})
export class ManageProduct {
  searchText = '';
  selectedCategory = 'All';
  coins = 1250;
  xp = 780;

  newProduct = { name: '', price: 0, category: 'Bottle', eco: 50 };

  products = [
    { id: 1, name: 'Steel Hero Bottle', emoji: '🍶', price: 499, stock: 12, category: 'Bottle', eco: 95, durability: 90, co2: '12kg Saved', rarity: 'Legendary', color: '#ffd700' },
    { id: 2, name: 'Bamboo Brush Ninja', emoji: '🪥', price: 149, stock: 50, category: 'Daily Use', eco: 88, durability: 100, co2: '5kg Saved', rarity: 'Epic', color: '#c084fc' },
    { id: 3, name: 'Cloth Bag Warrior', emoji: '🛍️', price: 299, stock: 20, category: 'Bag', eco: 98, durability: 75, co2: '20kg Saved', rarity: 'Legendary', color: '#ffd700' },
    { id: 4, name: 'Wooden Comb Healer', emoji: '🪮', price: 199, stock: 35, category: 'Daily Use', eco: 85, durability: 95, co2: '3kg Saved', rarity: 'Rare', color: '#60a5fa' },
    { id: 5, name: 'Glass Bottle Queen', emoji: '🫙', price: 399, stock: 8, category: 'Bottle', eco: 70, durability: 60, co2: '8kg Saved', rarity: 'Epic', color: '#c084fc' },
    { id: 6, name: 'Steel Straw Boss', emoji: '🥤', price: 99, stock: 100, category: 'Daily Use', eco: 92, durability: 100, co2: '15kg Saved', rarity: 'Common', color: '#9ca3af' },
  ];

  get filteredProducts() {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchText.toLowerCase()) &&
      (this.selectedCategory === 'All' || p.category === this.selectedCategory)
    );
  }

  addProduct() {
    if (!this.newProduct.name) { alert('Enter Product Name!'); return; }
    this.products.push({
      id: this.products.length + 1,
      name: this.newProduct.name,
      emoji: '♻️',
      price: this.newProduct.price,
      stock: 10,
      category: this.newProduct.category,
      eco: this.newProduct.eco,
      durability: 100,
      co2: '0kg Saved',
      rarity: 'New',
      color: '#4ade80'
    });
    this.coins += 50;
    this.xp += 100;
    alert('New Eco Product Unlocked! +100 XP +50 Coins 🎉');
    this.newProduct = { name: '', price: 0, category: 'Bottle', eco: 50 };
  }

  boostProduct(p: any) {
    p.durability = Math.min(100, p.durability + 10);
    this.xp += 10;
    alert(p.name + ' Boosted! ⚡ Durability +10');
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
    alert('Product Removed!');
  }
}