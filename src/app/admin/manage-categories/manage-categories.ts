import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-categories.html',
  styleUrl: './manage-categories.css'
})
export class ManageCategories {
  searchText = '';
  coins = 1250;
  xp = 780;

  newCategory = { name: '', emoji: '♻️', desc: '' };

  categories = [
    { id: 1, name: 'Bottle', emoji: '🍶', desc: 'Steel, Glass & Bamboo Bottles', products: 24, level: 8, eco: 95, color: '#38bdf8', unlocked: true },
    { id: 2, name: 'Bag', emoji: '🛍️', desc: 'Cloth, Jute & Canvas Bags', products: 18, level: 7, eco: 98, color: '#22c55e', unlocked: true },
    { id: 3, name: 'Daily Use', emoji: '🪥', desc: 'Brush, Comb, Straw & More', products: 32, level: 6, eco: 88, color: '#c084fc', unlocked: true },
    { id: 4, name: 'Kitchen', emoji: '🍽️', desc: 'Wooden Spoon, Plates & Storage', products: 15, level: 5, eco: 85, color: '#f97316', unlocked: true },
    { id: 5, name: 'Fashion', emoji: '👕', desc: 'Organic Cotton Clothes', products: 9, level: 3, eco: 70, color: '#f43f5e', unlocked: true },
    { id: 6, name: 'Home Decor', emoji: '🪴', desc: 'Eco Pots, Candles & Decor', products: 0, level: 1, eco: 60, color: '#9ca3af', unlocked: false },
  ];

  emojis = ['🍶', '🛍️', '🪥', '🍽️', '👕', '🪴', '🧴', '📦', '🌿', '♻️'];

  get filteredCategories() {
    return this.categories.filter(c =>
      c.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  addCategory() {
    if (!this.newCategory.name) { alert('Enter Category Name!'); return; }
    this.categories.push({
      id: this.categories.length + 1,
      name: this.newCategory.name,
      emoji: this.newCategory.emoji,
      desc: this.newCategory.desc || 'New Eco Category',
      products: 0,
      level: 1,
      eco: 50,
      color: '#4ade80',
      unlocked: true
    });
    this.coins += 50;
    this.xp += 100;
    alert('New Category Unlocked! +100 XP +50 Coins 🎉');
    this.newCategory = { name: '', emoji: '♻️', desc: '' };
  }

  levelUp(c: any) {
    if (c.level < 10) {
      c.level++;
      c.eco = Math.min(100, c.eco + 5);
      this.xp += 20;
      alert(c.name + ' Level Up! Now Level ' + c.level + ' ⚡');
    } else {
      alert('Max Level Reached! 🏆');
    }
  }

  deleteCategory(id: number) {
    this.categories = this.categories.filter(c => c.id !== id);
    alert('Category Removed!');
  }

  toggleLock(c: any) {
    c.unlocked = !c.unlocked;
  }
}