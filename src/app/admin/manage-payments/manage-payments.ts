import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-payments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-payments.html',
  styleUrl: './manage-payments.css'
})
export class ManagePayments {
  searchText = '';
  selectedStatus = 'All';
  coins = 1250;
  xp = 780;

  payments = [
    { id: '#PAY-501', orderId: '#ORD-101', customer: 'Priya Sharma', emoji: '👩', method: 'UPI', methodIcon: '📱', amount: 998, status: 'Paid', date: '01 Dec', eco: 95 },
    { id: '#PAY-502', orderId: '#ORD-102', customer: 'Rahul Patil', emoji: '👨', method: 'Card', methodIcon: '💳', amount: 299, status: 'Paid', date: '01 Dec', eco: 88 },
    { id: '#PAY-503', orderId: '#ORD-103', customer: 'Sneha K.', emoji: '👧', method: 'Cash on Delivery', methodIcon: '💵', amount: 447, status: 'Pending', date: '30 Nov', eco: 70 },
    { id: '#PAY-504', orderId: '#ORD-104', customer: 'Amit Verma', emoji: '🧑', method: 'Net Banking', methodIcon: '🏦', amount: 399, status: 'Failed', date: '30 Nov', eco: 60 },
    { id: '#PAY-505', orderId: '#ORD-105', customer: 'Neha Desai', emoji: '👩‍🦰', method: 'UPI', methodIcon: '📱', amount: 495, status: 'Paid', date: '29 Nov', eco: 92 },
    { id: '#PAY-506', orderId: '#ORD-106', customer: 'Karan M.', emoji: '👦', method: 'Wallet', methodIcon: '👛', amount: 398, status: 'Refunded', date: '28 Nov', eco: 50 },
  ];

  get filteredPayments() {
    return this.payments.filter(p =>
      (p.customer.toLowerCase().includes(this.searchText.toLowerCase()) ||
        p.id.toLowerCase().includes(this.searchText.toLowerCase()) ||
        p.orderId.toLowerCase().includes(this.searchText.toLowerCase())) &&
      (this.selectedStatus === 'All' || p.status === this.selectedStatus)
    );
  }

  get totals() {
    return {
      totalRevenue: this.payments.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0),
      pending: this.payments.filter(p => p.status === 'Pending').reduce((sum, p) => sum + p.amount, 0),
      failed: this.payments.filter(p => p.status === 'Failed').length,
      refunded: this.payments.filter(p => p.status === 'Refunded').reduce((sum, p) => sum + p.amount, 0),
    };
  }

  markAsPaid(p: any) {
    p.status = 'Paid';
    this.coins += 50;
    this.xp += 50;
    alert('Payment Collected! +50 XP +50 Coins 💰');
  }

  refundPayment(p: any) {
    p.status = 'Refunded';
    alert('Amount Refunded to ' + p.customer);
  }

  retryPayment(p: any) {
    p.status = 'Pending';
    alert('Retrying Payment... 🔄');
  }

  getStatusClass(status: string) {
    if (status === 'Paid') return 'paid';
    if (status === 'Pending') return 'pending';
    if (status === 'Failed') return 'failed';
    return 'refunded';
  }

  getStatusEmoji(status: string) {
    if (status === 'Paid') return '✅';
    if (status === 'Pending') return '⏳';
    if (status === 'Failed') return '❌';
    return '↩️';
  }
}