import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-driver-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './driver-login.html',
  styleUrl: './driver-login.css'
})
export class DriverLoginComponent {
  // Form data
  phoneNumber: string = '';
  password: string = '';
  rememberMe: boolean = false;
  
  // UI state
  isLoading: boolean = false;
  showPassword: boolean = false;
  errorMessage: string = '';

  constructor(private router: Router) {}

  // Toggle password visibility
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Handle form submission
  onSubmit(): void {
    if (!this.phoneNumber || !this.password) {
      this.errorMessage = 'Please enter both phone number and password';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Simulate login API call
    setTimeout(() => {
      // Mock authentication - in real app, this would call your API
      if (this.phoneNumber === '9876543210' && this.password === 'driver123') {
        // Store driver session
        sessionStorage.setItem('driverLoggedIn', 'true');
        sessionStorage.setItem('driverPhone', this.phoneNumber);
        sessionStorage.setItem('driverName', 'Rajesh Kumar');
        
        // Navigate to driver dashboard
        this.router.navigate(['/driver/dashboard']);
      } else {
        this.errorMessage = 'Invalid phone number or password';
        this.isLoading = false;
      }
    }, 1500);
  }

  // Navigate to customer login
  goToCustomerLogin(): void {
    this.router.navigate(['/customer']);
  }

  // Navigate to admin login
  goToAdminLogin(): void {
    this.router.navigate(['/admin/login']);
  }

  // Navigate to home
  goToHome(): void {
    this.router.navigate(['/']);
  }
}

