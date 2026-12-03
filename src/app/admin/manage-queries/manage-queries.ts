import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-queries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-queries.html',
  styleUrl: './manage-queries.css'
})
export class ManageQueries {
  searchText = '';
  selectedFilter = 'All';
  coins = 1250;
  xp = 780;

  replyText = '';

  queries = [
    { id: 1, ticket: '#Q-101', name: 'Priya Sharma', emoji: '🧝‍♀️', email: 'priya@gmail.com', subject: 'Order not delivered yet', message: 'My order #ORD-101 is still showing pending. Please check.', category: 'Order', priority: 'High', status: 'New', date: '01 Dec', color: '#ef4444' },
    { id: 2, ticket: '#Q-102', name: 'Rahul Patil', emoji: '🧙‍♂️', email: 'rahul@gmail.com', subject: 'Refund not received', message: 'I returned product but refund not credited yet.', category: 'Payment', priority: 'High', status: 'In Progress', date: '01 Dec', color: '#f97316' },
    { id: 3, ticket: '#Q-103', name: 'Sneha K.', emoji: '🧚‍♀️', email: 'sneha@gmail.com', subject: 'Bottle size query', message: 'Is Steel Bottle 1 litre available in green color?', category: 'Product', priority: 'Low', status: 'New', date: '30 Nov', color: '#60a5fa' },
    { id: 4, ticket: '#Q-104', name: 'Amit Verma', emoji: '🦸‍♂️', email: 'amit@gmail.com', subject: 'Coupon not working', message: 'ECO10 code is showing invalid. Please help.', category: 'Offer', priority: 'Medium', status: 'Resolved', date: '30 Nov', color: '#22c55e' },
    { id: 5, ticket: '#Q-105', name: 'Neha Desai', emoji: '👸', email: 'neha@gmail.com', subject: 'Damaged product received', message: 'My cloth bag came damaged. Need replacement.', category: 'Order', priority: 'High', status: 'In Progress', date: '29 Nov', color: '#ef4444' },
    { id: 6, ticket: '#Q-106', name: 'Karan M.', emoji: '🥷', email: 'karan@gmail.com', subject: 'Delivery time?', message: 'How many days for delivery to Pune?', category: 'Delivery', priority: 'Low', status: 'New', date: '29 Nov', color: '#9ca3af' },
  ];

  get filteredQueries() {
    return this.queries.filter(q => {
      const match = q.name.toLowerCase().includes(this.searchText.toLowerCase()) || q.subject.toLowerCase().includes(this.searchText.toLowerCase()) || q.ticket.toLowerCase().includes(this.searchText.toLowerCase());
      if (this.selectedFilter === 'All') return match;
      return match && q.status === this.selectedFilter;
    });
  }

  get counts() {
    return {
      total: this.queries.length,
      new: this.queries.filter(q => q.status === 'New').length,
      progress: this.queries.filter(q => q.status === 'In Progress').length,
      resolved: this.queries.filter(q => q.status === 'Resolved').length,
    };
  }

  startQuest(q: any) {
    q.status = 'In Progress';
    alert('Quest Started! Solve it fast! ⚔️');
  }

  resolveQuest(q: any) {
    q.status = 'Resolved';
    this.coins += 50;
    this.xp += 100;
    alert('Quest Completed! +100 XP +50 Coins 🏆');
  }

  replyToUser(q: any) {
    if (!this.replyText) { alert('Type reply first!'); return; }
    alert('Reply sent to ' + q.name + ': ' + this.replyText);
    this.replyText = '';
    q.status = 'Resolved';
    this.coins += 30;
    this.xp += 50;
  }

  deleteQuery(id: number) {
    this.queries = this.queries.filter(q => q.id !== id);
    alert('Query Deleted!');
  }

  getStatusClass(status: string) {
    if (status === 'New') return 'new';
    if (status === 'In Progress') return 'progress';
    return 'resolved';
  }
}