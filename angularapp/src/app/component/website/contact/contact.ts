import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {
  contactForm: ContactForm = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  isLoading: boolean = false;
  isSubmitted: boolean = false;

  constructor(private router: Router) {}

  onSubmit(): void {
    if (this.isLoading) {
      return;
    }

    // Validate form
    if (!this.contactForm.name || !this.contactForm.email || !this.contactForm.message) {
      alert('Please fill in all required fields.');
      return;
    }

    this.isLoading = true;

    // Simulate form submission
    setTimeout(() => {
      console.log('Contact form submitted:', this.contactForm);
      this.isSubmitted = true;
      this.isLoading = false;
      
      // Reset form after 3 seconds
      setTimeout(() => {
        this.isSubmitted = false;
        this.contactForm = {
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        };
      }, 3000);
    }, 1500);
  }

  goToHome(): void {
    this.router.navigate(['/']);
  }
}
