import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-reviews',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './review.html',
  styleUrl: './review.css'
})
export class Review {
  searchText = '';
  selectedFilter = 'All';
  coins = 1250;
  xp = 780;

  reviews = [
    { id: 1, name: 'Priya Sharma', emoji: '🧝‍♀️', product: 'Steel Hero Bottle', productEmoji: '🍶', rating: 5, comment: 'Best bottle ever! Very good quality and eco friendly.', date: '01 Dec', status: 'Approved', helpful: 24, color: '#22c55e' },
    { id: 2, name: 'Rahul Patil', emoji: '🧙‍♂️', product: 'Cloth Bag Warrior', productEmoji: '🛍️', rating: 4, comment: 'Nice bag, strong material. Delivery was little late.', date: '01 Dec', status: 'Approved', helpful: 12, color: '#eab308' },
    { id: 3, name: 'Sneha K.', emoji: '🧚‍♀️', product: 'Bamboo Brush Ninja', productEmoji: '🪥', rating: 2, comment: 'Brush broke in 1 week. Not happy with quality.', date: '30 Nov', status: 'Pending', helpful: 5, color: '#ef4444' },
    { id: 4, name: 'Amit Verma', emoji: '🦸‍♂️', product: 'Glass Bottle Queen', productEmoji: '🫙', rating: 5, comment: 'Beautiful design! Everyone asks where I bought it.', date: '30 Nov', status: 'Approved', helpful: 30, color: '#22c55e' },
    { id: 5, name: 'Neha Desai', emoji: '👸', product: 'Steel Straw Boss', productEmoji: '🥤', rating: 1, comment: 'Worst product. Straw is too small. Want refund.', date: '29 Nov', status: 'Pending', helpful: 2, color: '#ef4444' },
    { id: 6, name: 'Karan M.', emoji: '🥷', product: 'Wooden Comb Healer', productEmoji: '🪮', rating: 3, comment: 'Okay product, average quality for this price.', date: '29 Nov', status: 'Rejected', helpful: 1, color: '#9ca3af' },
  ];

  get filteredReviews() {
    return this.reviews.filter(r => {
      const match = r.name.toLowerCase().includes(this.searchText.toLowerCase()) || r.product.toLowerCase().includes(this.searchText.toLowerCase());
      if (this.selectedFilter === 'All') return match;
      if (this.selectedFilter === '5 Star' || this.selectedFilter === '1 Star') {
        const star = this.selectedFilter === '5 Star' ? 5 : 1;
        return match && r.rating === star;
      }
      return match && r.status === this.selectedFilter;
    });
  }

  get counts() {
    const total = this.reviews.length;
    const avg = total > 0 ? (this.reviews.reduce((s, r) => s + r.rating, 0) / total).toFixed(1) : '0';
    return {
      total,
      avg,
      fiveStar: this.reviews.filter(r => r.rating === 5).length,
      pending: this.reviews.filter(r => r.status === 'Pending').length,
      rejected: this.reviews.filter(r => r.status === 'Rejected').length,
    };
  }

  getStars(rating: number) {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  approveReview(r: any) {
    r.status = 'Approved';
    this.coins += 20;
    this.xp += 30;
    alert('Review Approved! +30 XP ⭐');
  }

  rejectReview(r: any) {
    r.status = 'Rejected';
    alert('Review Rejected! 🚫');
  }

  replyReview(r: any) {
    alert('Reply sent to ' + r.name + '! Thanks for your feedback 🙏');
    this.coins += 10;
  }

  deleteReview(id: number) {
    this.reviews = this.reviews.filter(r => r.id !== id);
    alert('Review Deleted!');
  }

  getRatingClass(rating: number) {
    if (rating >= 4) return 'good';
    if (rating === 3) return 'average';
    return 'bad';
  }
}