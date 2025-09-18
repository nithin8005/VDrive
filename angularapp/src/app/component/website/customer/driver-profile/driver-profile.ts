import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-driver-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './driver-profile.html',
  styleUrl: './driver-profile.css'
})
export class DriverProfileComponent implements OnInit {
  constructor(private router: Router) {}

  // Navigation bar visibility
  isHeaderVisible = true;
  lastScrollTop = 0;

  // Payment method
  selectedPaymentMethod: string = 'online';

  // Assigned driver data (mock data - in real app, this would come from API)
  assignedDriver = {
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    photo: 'https://via.placeholder.com/80x80/2563eb/ffffff?text=RK',
    rating: 4.8,
    totalRides: 1250,
    experience: 5,
    vehicle: 'Maruti Swift (KA-01-AB-1234)'
  };

  // Booking details (passed from previous page)
  bookingDetails = {
    pickup: 'MG Road, Bangalore',
    dropoff: 'Kempegowda International Airport',
    date: '2024-01-15',
    time: '14:30',
    estimatedFare: 850,
    serviceType: 'driver',
    duration: '8 Hours',
    tripType: 'Local'
  };

  ngOnInit(): void {
    // Scroll to top of page
    window.scrollTo(0, 0);
    
    // Load booking details from session storage or route params
    const savedBookingDetails = sessionStorage.getItem('bookingDetails');
    if (savedBookingDetails) {
      this.bookingDetails = { ...this.bookingDetails, ...JSON.parse(savedBookingDetails) };
    }

    // Mock driver assignment (in real app, this would be from API)
    this.assignDriver();
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Hide header when scrolling down, show when scrolling up
    if (scrollTop > this.lastScrollTop && scrollTop > 100) {
      this.isHeaderVisible = false;
    } else {
      this.isHeaderVisible = true;
    }
    
    this.lastScrollTop = scrollTop;
  }

  assignDriver(): void {
    // Mock driver assignment logic
    // In real app, this would call an API to find and assign a driver
    console.log('Assigning driver for booking:', this.bookingDetails);
    
    // Simulate driver assignment with different drivers
    const drivers = [
      {
        name: 'Rajesh Kumar',
        phone: '+91 98765 43210',
        photo: 'https://via.placeholder.com/80x80/2563eb/ffffff?text=RK',
        rating: 4.8,
        totalRides: 1250,
        experience: 5,
        vehicle: 'Maruti Swift (KA-01-AB-1234)'
      },
      {
        name: 'Suresh Patel',
        phone: '+91 87654 32109',
        photo: 'https://via.placeholder.com/80x80/10b981/ffffff?text=SP',
        rating: 4.9,
        totalRides: 980,
        experience: 4,
        vehicle: 'Honda City (KA-02-CD-5678)'
      },
      {
        name: 'Amit Singh',
        phone: '+91 76543 21098',
        photo: 'https://via.placeholder.com/80x80/f59e0b/ffffff?text=AS',
        rating: 4.7,
        totalRides: 1100,
        experience: 6,
        vehicle: 'Toyota Innova (KA-03-EF-9012)'
      }
    ];

    // Randomly assign a driver
    const randomDriver = drivers[Math.floor(Math.random() * drivers.length)];
    this.assignedDriver = randomDriver;
  }

  selectPaymentMethod(method: string): void {
    this.selectedPaymentMethod = method;
  }

  callDriver(): void {
    // In real app, this would initiate a call
    window.open(`tel:${this.assignedDriver.phone}`, '_self');
  }

  confirmBooking(): void {
    const bookingData = {
      ...this.bookingDetails,
      driver: this.assignedDriver,
      paymentMethod: this.selectedPaymentMethod,
      bookingId: this.generateBookingId(),
      status: 'confirmed'
    };

    // Save booking data
    sessionStorage.setItem('confirmedBooking', JSON.stringify(bookingData));

    if (this.selectedPaymentMethod === 'online') {
      // Redirect to payment gateway
      this.processOnlinePayment(bookingData);
    } else {
      // Show confirmation for cash payment
      this.showCashPaymentConfirmation(bookingData);
    }
  }

  processOnlinePayment(bookingData: any): void {
    // Mock online payment processing
    console.log('Processing online payment for booking:', bookingData);
    
    // In real app, this would redirect to payment gateway
    alert(`Online payment initiated for ₹${bookingData.estimatedFare}. Booking confirmed!`);
    
    // Scroll to top before navigation
    window.scrollTo(0, 0);
    
    // Navigate to customer home page
    this.router.navigate(['/customer']);
  }

  showCashPaymentConfirmation(bookingData: any): void {
    // Show cash payment confirmation
    const message = `Booking confirmed!\n\nDriver: ${bookingData.driver.name}\nPhone: ${bookingData.driver.phone}\nAmount: ₹${bookingData.estimatedFare}\nPayment: Cash on delivery\n\nYour driver will contact you soon.`;
    
    alert(message);
    
    // Scroll to top before navigation
    window.scrollTo(0, 0);
    
    // Navigate to customer home page
    this.router.navigate(['/customer']);
  }

  cancelBooking(): void {
    if (confirm('Are you sure you want to cancel this booking?')) {
      // Clear booking data
      sessionStorage.removeItem('bookingDetails');
      sessionStorage.removeItem('confirmedBooking');
      
      // Navigate back to booking page
      this.router.navigate(['/customer/booking']);
    }
  }

  goBack(): void {
    this.router.navigate(['/customer/booking']);
  }

  private generateBookingId(): string {
    // Generate a unique booking ID
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `DRV${timestamp}${random}`;
  }
}
