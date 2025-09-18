import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface LoginData {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface SignupData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginData: LoginData = {
    email: '',
    password: '',
    rememberMe: false
  };

  signupData: SignupData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  };

  isSignupMode: boolean = false;
  showPassword: boolean = false;
  showSignupPassword: boolean = false;
  showConfirmPassword: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private router: Router) {}

  setAuthMode(isSignup: boolean): void {
    this.isSignupMode = isSignup;
    this.errorMessage = '';
    // Reset form data when switching modes
    if (isSignup) {
      this.loginData = { email: '', password: '', rememberMe: false };
    } else {
      this.signupData = { firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: '', acceptTerms: false };
    }
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleSignupPassword(): void {
    this.showSignupPassword = !this.showSignupPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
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
      // Mock authentication logic
      if (this.loginData.email === 'admin@driveu.com' && this.loginData.password === 'admin123') {
        // Store login state
        if (this.loginData.rememberMe) {
          localStorage.setItem('rememberMe', 'true');
          localStorage.setItem('userEmail', this.loginData.email);
        } else {
          sessionStorage.setItem('isLoggedIn', 'true');
        }
        
        // Navigate to dashboard
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.errorMessage = 'Invalid email or password. Please try again.';
      }
      
      this.isLoading = false;
    }, 1500);
  }

  onSignup(): void {
    if (this.isLoading) return;

    this.isLoading = true;
    this.errorMessage = '';

    // Validate password match
    if (this.signupData.password !== this.signupData.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      this.isLoading = false;
      return;
    }

    // Simulate API call
    setTimeout(() => {
      // Mock signup logic - in real app, this would call your backend API
      console.log('Signup data:', this.signupData);
      
      // Simulate successful signup
      this.errorMessage = '';
      
      // Show success message and switch to login
      alert('Account created successfully! Please sign in with your credentials.');
      this.setAuthMode(false);
      
      this.isLoading = false;
    }, 2000);
  }

  ngOnInit(): void {
    // Check if user is already logged in
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') || localStorage.getItem('rememberMe');
    if (isLoggedIn) {
      this.router.navigate(['/admin/dashboard']);
    }

    // Pre-fill email if remembered
    const rememberedEmail = localStorage.getItem('userEmail');
    if (rememberedEmail) {
      this.loginData.email = rememberedEmail;
      this.loginData.rememberMe = true;
    }
  }

}
