import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.services';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './registration.html',
  styleUrl: './registration.css'
})
export class Signup {
  fullName = '';
  email = '';
  phone = '';
  password = '';
  confirmPassword = '';
  showPassword = false;
  showConfirmPassword = false;
  agree = false;
  isLoading = false;
  errorMsg = '';
  successMsg = '';

  constructor(private auth: AuthService, private router: Router) { }

  get passwordStrength(): string {
    if (!this.password) return '';
    if (this.password.length < 6) return 'Weak';
    if (this.password.length < 10) return 'Medium';
    return 'Strong';
  }

  onRegister() {
    this.errorMsg = '';
    this.successMsg = '';

    if (!this.fullName || !this.email || !this.password || !this.confirmPassword) {
      this.errorMsg = 'Please fill all required fields!';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMsg = 'Passwords do not match!';
      return;
    }
    if (this.password.length < 6) {
      this.errorMsg = 'Password must be at least 6 characters!';
      return;
    }
    if (!this.agree) {
      this.errorMsg = 'Please accept Terms & Conditions!';
      return;
    }

    this.isLoading = true;

    const data = {
      fullName: this.fullName,
      email: this.email,
      phone: this.phone,
      password: this.password,
      role: 'USER'
    };

    // Backend Call - http://localhost:9090/api/auth/register
    this.auth.register(data).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.successMsg = 'Account Created Successfully! Redirecting to Login...';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1200);
      },
      error: (err) => {
        this.isLoading = false;
        console.log(err);
        if (err.status === 0) {
          this.errorMsg = 'Backend is not running! Start Spring Boot on port 9090.';
        } else if (err.status === 400) {
          this.errorMsg = err.error?.message || 'Email already registered!';
        } else {
          this.errorMsg = err.error?.message || 'Registration failed, please try again.';
        }
      }
    });
  }
}