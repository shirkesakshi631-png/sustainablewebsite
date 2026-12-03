import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-history.html',
  styleUrl: './order-history.css'
})
export class OrderHistory {
  orders: any[] = [];
  filter: string = 'All';

  constructor() {
    const saved = localStorage.getItem('myOrders');
    if (saved) this.orders = JSON.parse(saved);

    // Jar order nasel tar demo sathi 2 order dakhvayche
    if (this.orders.length === 0) {
      this.orders = [
        {
          id: 'ORD4821', date: '28 Nov 2026', total: 1198,
          payment: 'Cash on Delivery', status: 'Delivered',
          address: 'Satara - 415001',
          items: [
            { name: 'Bamboo Toothbrush Set', price: 499, img: '🧴', qty: 1 },
            { name: 'Soy Wax Candle', price: 699, img: '🕯️', qty: 1 },
          ]
        },
        {
          id: 'ORD4755', date: '20 Nov 2026', total: 749,
          payment: 'UPI - rohan@okhdfc', status: 'Shipped',
          address: 'Satara - 415001',
          items: [
            { name: 'Bamboo Lunch Box', price: 749, img: '🌿', qty: 1 },
          ]
        },
        {
          id: 'ORD4602', date: '12 Nov 2026', total: 349,
          payment: 'Card', status: 'Cancelled',
          address: 'Satara - 415001',
          items: [
            { name: 'Jute Shopping Bag', price: 349, img: '🛍️', qty: 1 },
          ]
        },
      ];
    }
  }

  get filteredOrders() {
    if (this.filter === 'All') return this.orders;
    return this.orders.filter(o => o.status === this.filter);
  }

  get totalSpent() {
    return this.orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
  }

  cancelOrder(order: any) {
    if (confirm('Ha order cancel karaycha ka?')) {
      order.status = 'Cancelled';
      localStorage.setItem('myOrders', JSON.stringify(this.orders));
    }
  }

  reorder(order: any) {
    alert(order.id + ' parat cart madhe takla! 🛒');
  }

  trackOrder(order: any) {
    alert(order.id + ' - ' + order.status + ' ahe. Lokerach pohchnar! 🚚');
  }
}