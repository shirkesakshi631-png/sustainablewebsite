import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cancel-order',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cancel-order.html',
  styleUrl: './cancel-order.css'
})
export class CancelOrder {
  step = 1;
  selectedReason = '';
  otherReason = '';
  isCancelling = false;

  order = {
    id: 'ORD4821',
    date: '28 Nov 2026',
    total: 1198,
    payment: 'Cash on Delivery',
    status: 'Confirmed',
    items: [
      { name: 'Bamboo Toothbrush Set', price: 499, img: '🧴', qty: 1 },
      { name: 'Soy Wax Candle', price: 699, img: '🕯️', qty: 1 },
    ]
  };

  reasons = [
    { emoji: '😅', title: 'Ordered By Mistake', desc: 'Clicked by mistake' },
    { emoji: '💸', title: 'Found It Cheaper', desc: 'Got better price elsewhere' },
    { emoji: '⏳', title: 'Delivery Is Late', desc: 'Taking too long' },
    { emoji: '🤔', title: 'Changed My Mind', desc: 'I do not want it now' },
    { emoji: '📦', title: 'Wrong Item Ordered', desc: 'Wrong size / colour' },
    { emoji: '✍️', title: 'Other Reason', desc: 'Tell us why' },
  ];

  constructor(private router: Router) {
    const saved = localStorage.getItem('myOrders');
    if (saved) {
      const orders = JSON.parse(saved);
      if (orders.length > 0) this.order = orders[0];
    }
  }

  selectReason(reason: string) {
    this.selectedReason = reason;
  }

  goToOffer() {
    if (!this.selectedReason) {
      alert('Please select a reason first');
      return;
    }
    this.step = 2;
    window.scrollTo(0, 0);
  }

  keepOrder() {
    alert('Thank You! Your order is safe. Order will be delivered soon.');
    this.router.navigate(['/my-orders']);
  }

  confirmCancel() {
    this.step = 3;
    this.isCancelling = true;
    setTimeout(() => {
      this.isCancelling = false;
      this.step = 4;

      const saved = JSON.parse(localStorage.getItem('myOrders') || '[]');
      const updated = saved.map((o: any) =>
        o.id === this.order.id ? { ...o, status: 'Cancelled' } : o
      );
      localStorage.setItem('myOrders', JSON.stringify(updated));
    }, 2500);
  }

  goToOrders() {
    this.router.navigate(['/my-orders']);
  }
}