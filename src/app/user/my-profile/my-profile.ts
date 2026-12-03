import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './my-profile.html',
  styleUrl: './my-profile.css'
})
export class MyProfile {
  isEditing = false;
  selectedAvatar = '😎';
  showAvatarPicker = false;

  user = {
    name: 'Sakshi Shirke',
    email: 'sakshishirke10@gmail.com',
    phone: '9876543210',
    city: 'Satara',
    pincode: '415001',
    address: 'Powai Naka, Satara, Maharashtra',
    joined: 'Jan 2026',
    level: 7,
    xp: 2450,
    maxXp: 3000,
    coins: 1250,
    rank: 'Eco Warrior',
    orders: 12,
    wishlist: 8,
    reviews: 5
  };

  avatars = ['😎', '🦸', '🧑‍🎤', '👨‍🚀', '🐯', '🦁', '🐲', '🤖', '👽', '🦊', '🐼', '🔥'];

  badges = [
    { icon: '🌱', title: 'Eco Starter', desc: 'First Eco Order', unlocked: true },
    { icon: '🔥', title: 'On Fire', desc: '5 Orders in a Month', unlocked: true },
    { icon: '💎', title: 'Diamond Buyer', desc: 'Spent ₹10,000+', unlocked: true },
    { icon: '👑', title: 'Eco King', desc: 'Spent ₹25,000+', unlocked: false },
    { icon: '⭐', title: 'Review Star', desc: '10 Reviews Given', unlocked: false },
    { icon: '🚀', title: 'Super Fast', desc: '100 Eco Coins Earned', unlocked: true },
  ];

  achievements = [
    { icon: '🏆', text: 'You saved 12 Kg Plastic!', progress: 80 },
    { icon: '🌳', text: 'You planted 3 Trees with us!', progress: 60 },
    { icon: '♻️', text: 'You recycled 25 Products!', progress: 45 },
  ];

  menuItems = [
    { icon: '📦', title: 'My Orders', desc: '12 Orders', link: '/my-orders' },
    { icon: '❤️', title: 'My Wishlist', desc: '8 Items Saved', link: '/wishlist' },
    { icon: '🎮', title: 'Track Order', desc: 'Live Tracking', link: '/order-track' },
    { icon: '💬', title: 'My Feedback', desc: '5 Reviews', link: '/feedback' },
    { icon: '🪙', title: 'Eco Coins', desc: '1250 Coins', link: '/profile' },
    { icon: '🎁', title: 'My Offers', desc: '3 Offers Active', link: '/profile' },
  ];

  constructor(private router: Router) { }

  get xpPercent() {
    return (this.user.xp / this.user.maxXp) * 100;
  }

  pickAvatar(a: string) {
    this.selectedAvatar = a;
    this.showAvatarPicker = false;
  }

  saveProfile() {
    this.isEditing = false;
    alert('Profile Saved! +50 XP Earned 🎉');
    this.user.xp += 50;
  }

  logout() {
    if (confirm('Bro, really logout? Your coins will miss you! 🥺')) {
      alert('Logged Out! Bye Bye 👋');
      this.router.navigate(['/browse-products']);
    }
  }
}