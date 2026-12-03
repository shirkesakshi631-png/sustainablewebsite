import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {
  xp = 650;
  maxXp = 1000;
  level = 5;
  water = 70;
  coins = 120;
  plantStage = '🌱';
  plantName = 'My Little Plant';

  stats = [
    { icon: '🛒', title: 'Orders', value: '128', msg: '+12 Today' },
    { icon: '💰', title: 'Revenue', value: '₹45,200', msg: 'Level Up!' },
    { icon: '👥', title: 'Users', value: '850', msg: 'New Friend!' },
    { icon: '📦', title: 'Products', value: '45', msg: 'In Stock' },
  ];

  quests = [
    { task: 'Check 5 Orders', done: true, xp: '+50 XP' },
    { task: 'Add New Product', done: false, xp: '+100 XP' },
    { task: 'Water the Plant', done: false, xp: '+20 XP' },
    { task: 'Reply to Queries', done: false, xp: '+80 XP' },
  ];

  waterPlant() {
    if (this.water < 100) {
      this.water += 10;
      this.xp += 20;
      if (this.xp >= 1000) {
        this.level++;
        this.xp = 0;
        this.plantStage = '🌳';
        alert('Yay! Level Up! Your plant is now a Tree 🌳');
      } else if (this.xp > 500) {
        this.plantStage = '🌿';
      }
      alert('Yay! Plant got water 💧 +20 XP');
    }
  }

  completeQuest(i: number) {
    this.quests[i].done = !this.quests[i].done;
    if (this.quests[i].done) {
      this.xp += 50;
    }
  }
}