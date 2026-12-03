import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-orders.html',
  styleUrl: './manage-orders.css'
})
export class ManageOrders {
  searchText = '';
  selectedStatus = 'All';
  coins = 1250;
  xp = 780;

  orders = [
    { id: '#ORD-101', customer: 'Priya Sharma', emoji: '👩', product: 'Steel Hero Bottle', qty: 2, total: 998, status: 'New', date: '01 Dec', eco: 95, progress: 10 },
    { id: '#ORD-102', customer: 'Rahul Patil', emoji: '👨', product: 'Cloth Bag Warrior', qty: 1, total: 299, status: 'Packing', date: '01 Dec', eco: 98, progress: 35 },
    { id: '#ORD-103', customer: 'Sneha K.', emoji: '👧', product: 'Bamboo Brush Ninja', qty: 3, total: 447, status: 'Shipped', date: '30 Nov', eco: 88, progress: 65 },
    { id: '#ORD-104', customer: 'Amit Verma', emoji: '🧑', product: 'Glass Bottle Queen', qty: 1, total: 399, status: 'Out for Delivery', date: '30 Nov', eco: 70, progress: 85 },
    { id: '#ORD-105', customer: 'Neha Desai', emoji: '👩‍🦰', product: 'Steel Straw Boss', qty: 5, total: 495, status: 'Delivered', date: '29 Nov', eco: 92, progress: 100 },
    { id: '#ORD-106', customer: 'Karan M.', emoji: '👦', product: 'Wooden Comb Healer', qty: 2, total: 398, status: 'Delivered', date: '28 Nov', eco: 85, progress: 100 },
  ];

  get filteredOrders() {
    return this.orders.filter(o =>
      (o.customer.toLowerCase().includes(this.searchText.toLowerCase()) ||
        o.id.toLowerCase().includes(this.searchText.toLowerCase()) ||
        o.product.toLowerCase().includes(this.searchText.toLowerCase())) &&
      (this.selectedStatus === 'All' || o.status === this.selectedStatus)
    );
  }

  get counts() {
    return {
      total: this.orders.length,
      pending: this.orders.filter(o => o.status === 'New' || o.status === 'Packing').length,
      shipped: this.orders.filter(o => o.status === 'Shipped' || o.status === 'Out for Delivery').length,
      delivered: this.orders.filter(o => o.status === 'Delivered').length,
    };
  }

  nextLevel(o: any) {
    if (o.status === 'New') { o.status = 'Packing'; o.progress = 35; }
    else if (o.status === 'Packing') { o.status = 'Shipped'; o.progress = 65; }
    else if (o.status === 'Shipped') { o.status = 'Out for Delivery'; o.progress = 85; }
    else if (o.status === 'Out for Delivery') {
      o.status = 'Delivered'; o.progress = 100;
      this.coins += 100; this.xp += 100;
      alert('Order Delivered! 🎉 +100 XP +100 Coins');
      return;
    } else { alert('Already Delivered! 🏆'); return; }
    this.xp += 20;
  }

  cancelOrder(id: string) {
    this.orders = this.orders.filter(o => o.id !== id);
    alert('Order Cancelled!');
  }

  getStatusClass(status: string) {
    if (status === 'New') return 'new';
    if (status === 'Packing') return 'packing';
    if (status === 'Shipped') return 'shipped';
    if (status === 'Out for Delivery') return 'out';
    return 'delivered';
  }

  getStatusEmoji(status: string) {
    if (status === 'New') return '🆕';
    if (status === 'Packing') return '📦';
    if (status === 'Shipped') return '🚚';
    if (status === 'Out for Delivery') return '🛵';
    return '🏆';
  }
}