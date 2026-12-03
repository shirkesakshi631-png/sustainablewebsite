import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './logout.html',
  styleUrl: './logout.css'
})
export class Logout {
  step = 1; // 1 = Ask, 2 = Cute Goodbye, 3 = Logged Out
  mood = 'sad';
  isLoggingOut = false;

  
  petName = 'Eco';
  petMoods = [
    { id: 'sad', emoji: '🥺', text: 'Please do not go...' },
    { id: 'cry', emoji: '😭', text: 'Nooo! I will miss you!' },
    { id: 'angry', emoji: '😤', text: 'Okay go, but come back fast!' },
    { id: 'sleep', emoji: '😴', text: 'Okay, I will sleep till you come back...' },
  ];

  funnyReasons = [
    'Just taking a break 😴',
    'My phone battery is low 🔋',
    'Someone else will use my phone 📱',
    'I am going to sleep 💤',
  ];

  selectedReason = '';

  constructor(private router: Router) { }

  selectMood(id: string) {
    this.mood = id;
  }

  selectReason(r: string) {
    this.selectedReason = r;
  }

  stayLoggedIn() {
    alert('Yay! You stayed! Eco is so happy! 🥳');
    this.router.navigate(['/profile']);
  }

  confirmLogout() {
    if (!this.selectedReason) {
      alert('Select one reason na, Eco wants to know 🥺');
      return;
    }
    this.step = 2;
    this.isLoggingOut = true;

    setTimeout(() => {
      this.isLoggingOut = false;
      this.step = 3;
      localStorage.removeItem('isLoggedIn');
    }, 2500);
  }

  loginAgain() {
    this.router.navigate(['/login']);
  }

  goToHome() {
    this.router.navigate(['/browse-products']);
  }
}