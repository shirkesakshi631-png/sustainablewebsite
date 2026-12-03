import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-track',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './track-order.html',
  styleUrl: './track-order.css'
})
export class trackOrder implements OnInit {
  orderId = 'ORD4821';
  xp = 0;
  level = 1;
  progress = 0;
  truckPos = 5;
  statusText = 'Order Confirmed... Loading Mission 🎮';
  isDelivered = false;


  levels = [
    { icon: '🎯', title: 'Mission Accepted', desc: 'Order Confirmed', done: false },
    { icon: '📦', title: 'Loot Packed', desc: 'Packed in Eco Box', done: false },
    { icon: '🚚', title: 'On The Way', desc: 'Rider Satara madhe ahe', done: false },
    { icon: '🏠', title: 'Mission Complete', desc: 'Delivered To You', done: false },
  ];

  ngOnInit() {
    this.startGame();
  }

  startGame() {
    // LEVEL 1
    setTimeout(() => this.unlock(0, 25, 100, 'Level 1 Clear! Loot Pack Hotay... 📦'), 800);
    // LEVEL 2
    setTimeout(() => this.unlock(1, 55, 250, 'Level 2 Clear! Rider Nighala... 🚚'), 2500);
    // LEVEL 3
    setTimeout(() => this.unlock(2, 85, 400, 'Level 3 Clear! Rider Tujhya Area Madhe Ahe... 🔥'), 4500);
    // LEVEL 4 - DELIVERED
    setTimeout(() => this.unlock(3, 100, 500, '🏆 MISSION COMPLETE! Order Delivered!'), 6500);
  }

  unlock(index: number, prog: number, xpGain: number, msg: string) {
    this.levels[index].done = true;
    this.progress = prog;
    this.truckPos = prog;
    this.xp = xpGain;
    this.level = index + 1;
    this.statusText = msg;
    if (index === 3) this.isDelivered = true;
  }

  replay() {
    this.xp = 0; this.level = 1; this.progress = 0; this.truckPos = 5;
    this.isDelivered = false;
    this.levels.forEach(l => l.done = false);
    this.startGame();
  }
}