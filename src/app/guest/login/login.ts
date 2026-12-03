import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.services';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  showPassword = false;
  rememberMe = false;
  isLoading = false;
  errorMsg = '';
  successMsg = '';

  constructor(private auth: AuthService, private router: Router) { }

  onLogin() {
    this.errorMsg = '';
    this.successMsg = '';

    if (!this.email || !this.password) {
      this.errorMsg = 'Please enter Email and Password!';
      return;
    }

    this.isLoading = true;

    const data = {
      email: this.email,
      password: this.password
    };

    // Backend Call - http://localhost:9090/api/auth/login
    this.auth.login(data).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.successMsg = 'Login Successful! Welcome back...';

        // Save Token & User
        if (res.token) localStorage.setItem('token', res.token);
        if (res.user) localStorage.setItem('user', JSON.stringify(res.user));

        setTimeout(() => {
          const role = res.user?.role || res.role;
          if (role === 'ADMIN' || role === 'admin') {
            this.router.navigate(['/admin/admin-dashboard']);
          } else {
            this.router.navigate(['/user/user-dashboard']);
          }
        }, 1000);
      },
      error: (err) => {
        this.isLoading = false;
        console.log(err);
        if (err.status === 0) {
          this.errorMsg = 'Backend is not running! Start Spring Boot on port 9090.';
        } else if (err.status === 401 || err.status === 400) {
          this.errorMsg = err.error?.message || 'Wrong Email or Password!';
        } else {
          this.errorMsg = err.error?.message || 'Login failed, please try again.';
        }
      }
    });
  }
}