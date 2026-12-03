import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-inventory.html',
  styleUrl: './manage-inventory.css'
})
export class ManageInventory {
  searchText = '';
  selectedFilter = 'All';
  coins = 1250;
  xp = 780;

  inventory = [
    { id: 1, name: 'Steel Hero Bottle', emoji: '🍶', category: 'Bottle', stock: 12, lowAt: 10, price: 499, eco: 95, status: 'Low', maxStock: 50 },
    { id: 2, name: 'Cloth Bag Warrior', emoji: '🛍️', category: 'Bag', stock: 45, lowAt: 10, price: 299, eco: 98, status: 'Full', maxStock: 50 },
    { id: 3, name: 'Bamboo Brush Ninja', emoji: '🪥', category: 'Daily Use', stock: 5, lowAt: 10, price: 149, eco: 88, status: 'Critical', maxStock: 50 },
    { id: 4, name: 'Glass Bottle Queen', emoji: '🫙', category: 'Bottle', stock: 0, lowAt: 10, price: 399, eco: 70, status: 'Out of Stock', maxStock: 50 },
    { id: 5, name: 'Steel Straw Boss', emoji: '🥤', category: 'Daily Use', stock: 100, lowAt: 10, price: 99, eco: 92, status: 'Full', maxStock: 100 },
    { id: 6, name: 'Wooden Comb Healer', emoji: '🪮', category: 'Daily Use', stock: 18, lowAt: 10, price: 199, eco: 85, status: 'Good', maxStock: 50 },
  ];

  get filteredInventory() {
    return this.inventory.filter(i => {
      const matchSearch = i.name.toLowerCase().includes(this.searchText.toLowerCase());
      if (this.selectedFilter === 'All') return matchSearch;
      if (this.selectedFilter === 'Low') return matchSearch && (i.status === 'Low' || i.status === 'Critical' || i.status === 'Out of Stock');
      return matchSearch && i.status === this.selectedFilter;
    });
  }

  get counts() {
    return {
      totalItems: this.inventory.reduce((sum, i) => sum + i.stock, 0),
      totalValue: this.inventory.reduce((sum, i) => sum + (i.stock * i.price), 0),
      low: this.inventory.filter(i => i.status === 'Low' || i.status === 'Critical').length,
      out: this.inventory.filter(i => i.status === 'Out of Stock').length,
    };
  }

  restock(item: any) {
    item.stock += 20;
    this.updateStatus(item);
    this.coins += 30;
    this.xp += 30;
    alert(item.name + ' Restocked! +20 Stock +30 XP 🎉');
  }

  addStock(item: any) {
    item.stock += 1;
    this.updateStatus(item);
  }

  removeStock(item: any) {
    if (item.stock > 0) {
      item.stock -= 1;
      this.updateStatus(item);
    }
  }

  updateStatus(item: any) {
    if (item.stock === 0) item.status = 'Out of Stock';
    else if (item.stock <= 5) item.status = 'Critical';
    else if (item.stock <= item.lowAt) item.status = 'Low';
    else if (item.stock >= item.maxStock * 0.8) item.status = 'Full';
    else item.status = 'Good';
  }

  getStatusClass(status: string) {
    if (status === 'Full') return 'full';
    if (status === 'Good') return 'good';
    if (status === 'Low') return 'low';
    if (status === 'Critical') return 'critical';
    return 'out';
  }

  getStatusEmoji(status: string) {
    if (status === 'Full') return '🟢';
    if (status === 'Good') return '🟡';
    if (status === 'Low') return '🟠';
    if (status === 'Critical') return '🔴';
    return '⚫';
  }
}