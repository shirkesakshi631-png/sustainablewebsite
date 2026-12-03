import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-users.html',
  styleUrl: './manage-users.css'
})
export class ManageUsers {
  searchText = '';
  selectedFilter = 'All';
  coins = 1250;
  xp = 780;

  users = [
    { id: 1, name: 'Priya Sharma', emoji: '🧝‍♀️', email: 'priya@gmail.com', role: 'Eco Warrior', level: 8, xp: 850, orders: 12, ecoPoints: 950, status: 'Active', badge: '🏆 Champion', color: '#ffd700' },
    { id: 2, name: 'Rahul Patil', emoji: '🧙‍♂️', email: 'rahul@gmail.com', role: 'Green Hero', level: 7, xp: 720, orders: 9, ecoPoints: 780, status: 'Active', badge: '⭐ Star', color: '#c084fc' },
    { id: 3, name: 'Sneha K.', emoji: '🧚‍♀️', email: 'sneha@gmail.com', role: 'Eco Warrior', level: 5, xp: 480, orders: 6, ecoPoints: 520, status: 'Active', badge: '🌱 Sprout', color: '#60a5fa' },
    { id: 4, name: 'Amit Verma', emoji: '🦸‍♂️', email: 'amit@gmail.com', role: 'New Player', level: 2, xp: 150, orders: 2, ecoPoints: 180, status: 'New', badge: '🆕 Newbie', color: '#9ca3af' },
    { id: 5, name: 'Neha Desai', emoji: '👸', email: 'neha@gmail.com', role: 'Eco Warrior', level: 9, xp: 920, orders: 15, ecoPoints: 1100, status: 'VIP', badge: '👑 Queen', color: '#ffd700' },
    { id: 6, name: 'Karan M.', emoji: '🥷', email: 'karan@gmail.com', role: 'Green Hero', level: 3, xp: 280, orders: 1, ecoPoints: 120, status: 'Blocked', badge: '🚫 Banned', color: '#ef4444' },
  ];

  get filteredUsers() {
    return this.users.filter(u => {
      const matchSearch = u.name.toLowerCase().includes(this.searchText.toLowerCase()) || u.email.toLowerCase().includes(this.searchText.toLowerCase());
      if (this.selectedFilter === 'All') return matchSearch;
      return matchSearch && u.status === this.selectedFilter;
    });
  }

  get counts() {
    return {
      total: this.users.length,
      active: this.users.filter(u => u.status === 'Active').length,
      vip: this.users.filter(u => u.status === 'VIP').length,
      blocked: this.users.filter(u => u.status === 'Blocked').length,
    };
  }

  giveReward(user: any) {
    user.ecoPoints += 50;
    user.xp += 50;
    this.xp += 10;
    alert(user.name + ' la +50 Eco Points milale! 🎁');
  }

  makeVip(user: any) {
    user.status = 'VIP';
    user.badge = '👑 VIP';
    alert(user.name + ' is now VIP! 👑');
  }

  toggleBlock(user: any) {
    if (user.status === 'Blocked') {
      user.status = 'Active';
      user.badge = '🌱 Sprout';
      alert(user.name + ' Unblocked! ✅');
    } else {
      user.status = 'Blocked';
      user.badge = '🚫 Banned';
      alert(user.name + ' Blocked! 🚫');
    }
  }

  deleteUser(id: number) {
    this.users = this.users.filter(u => u.id !== id);
    alert('User Removed!');
  }

  getStatusClass(status: string) {
    if (status === 'Active') return 'active';
    if (status === 'VIP') return 'vip';
    if (status === 'New') return 'new';
    return 'blocked';
  }
}