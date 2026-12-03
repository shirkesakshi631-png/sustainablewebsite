import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css'
})
export class AdminLogin {
  email = '';
  password = '';
  showPassword = false;
  rememberMe = false;
  isLoading = false;
  errorMsg = '';


  demoEmail = 'admin@ecoshop.com';
  demoPassword = 'admin123';

  constructor(private router: Router) { }

  login() {
    this.errorMsg = '';

    if (!this.email || !this.password) {
      this.errorMsg = 'Please enter Email and Password!';
      return;
    }

    this.isLoading = true;


    setTimeout(() => {
      this.isLoading = false;

      if (this.email === this.demoEmail && this.password === this.demoPassword) {
        alert('Welcome Back, Eco Boss! 🎮 +100 XP');
        localStorage.setItem('isAdminLoggedIn', 'true');
        this.router.navigate(['/admin-dashboard']);
      } else {
        this.errorMsg = 'Wrong Email or Password! Try again.';
      }
    }, 1000);
  }

  fillDemo() {
    this.email = this.demoEmail;
    this.password = this.demoPassword;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}