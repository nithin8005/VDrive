import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface LoginData {
  email: string;
  password: string;
  rememberMe: boolean;
}

@Component({
  selector: 'app-landing',
  imports: [CommonModule, FormsModule],
  templateUrl: './landing.html',
  styleUrl: './landing.css'
})
export class LandingComponent {
  loginData: LoginData = {
    email: '',
    password: '',
    rememberMe: false
  };

  showLoginModal: boolean = false;
  showPassword: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private router: Router) {}

  openLoginModal(): void {
    this.showLoginModal = true;
    this.errorMessage = '';
  }

  closeLoginModal(): void {
    this.showLoginModal = false;
    this.loginData = { email: '', password: '', rememberMe: false };
    this.errorMessage = '';
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onLogin(): void {
    if (this.isLoading) {
      return;
    }

    // Check if form is valid
    if (!this.loginData.email || !this.loginData.password) {
      this.errorMessage = 'Please enter both email and password.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Simulate API call
    setTimeout(() => {
      // Mock authentication logic - you can customize these credentials
      if (this.loginData.email === 'customer@driveu.com' && this.loginData.password === 'customer123') {
        // Store login state
        if (this.loginData.rememberMe) {
          localStorage.setItem('rememberMe', 'true');
          localStorage.setItem('userEmail', this.loginData.email);
          localStorage.setItem('userType', 'customer');
        } else {
          sessionStorage.setItem('isLoggedIn', 'true');
          sessionStorage.setItem('userType', 'customer');
        }
        
        // Navigate to customer page
        this.router.navigate(['/customer']);
      } else {
        this.errorMessage = 'Invalid email or password. Please try again.';
      }
      
      this.isLoading = false;
    }, 1500);
  }

}
