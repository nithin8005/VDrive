import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer-booking',
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class CustomerBookingComponent implements OnInit {
  constructor(private router: Router) {}

  // Navigation bar visibility
  isHeaderVisible = true;
  lastScrollTop = 0;

  // Booking form data
  pickupLocation: string = '';
  dropoffLocation: string = '';
  selectedServiceType: string = 'ride';
  selectedVehicleType: string = 'auto';
  selectedDate: string = '';
  selectedTime: string = '';
  selectedDuration: string = '1';
  selectedTripType: string = 'local';
  selectedOutstationDays: string = '1';
  selectedDropType: string = 'regular';
  startDate: string = '';
  endDate: string = '';
  numberOfHours: string = '1'; // New field for number of hours

  // Service types
  serviceTypes = [
    { id: 'ride', name: 'Book a Ride', icon: '🚗', description: 'Ride with our vehicles' },
    { id: 'driver', name: 'Hire a Driver', icon: '👨‍💼', description: 'Driver for your own car' }
  ];

  // Vehicle types (for ride booking)
  vehicleTypes = [
    { id: 'auto', name: 'Auto Rickshaw', icon: '🛺', baseFare: 30, perKm: 12 },
    { id: 'bike', name: 'Bike Taxi', icon: '🏍️', baseFare: 25, perKm: 8 },
    { id: 'car', name: 'Car', icon: '🚗', baseFare: 50, perKm: 15 },
    { id: 'suv', name: 'SUV', icon: '🚙', baseFare: 80, perKm: 20 }
  ];

  // Driver hiring durations
  driverDurations = [
    { id: '1', name: '1 Hour', price: 200, description: 'Perfect for short trips' },
    { id: '2', name: '2 Hours', price: 350, description: 'Half day service' },
    { id: '6', name: '6 Hours', price: 800, description: 'Half day service' },
    { id: '8', name: '8 Hours', price: 1000, description: 'Full day service' },
    { id: '12', name: '12 Hours', price: 1400, description: 'Extended service' }
  ];

  // Trip types for driver hiring
  tripTypes = [
    { id: 'local', name: 'Local', icon: '🏙️', description: 'Within city limits' },
    { id: 'outstation', name: 'Outstation', icon: '🚗', description: 'Inter-city travel' },
    { id: 'roundtrip', name: 'Round Trip', icon: '🔄', description: 'Return journey' }
  ];

  // Outstation days options
  outstationDays = [
    { id: '1', name: '1 Day', description: 'Single day trip', price: 1 },
    { id: '2', name: '2 Days', description: 'Weekend getaway', price: 2 },
    { id: '3', name: '3 Days', description: 'Short vacation', price: 3 },
    { id: '7', name: '1 Week', description: 'Extended trip', price: 7 }
  ];

  // Drop types for outstation
  dropTypes = [
    { id: 'regular', name: 'Regular Drop', icon: '📍', description: 'Standard drop-off' },
    { id: 'oneway', name: 'One Way', icon: '➡️', description: 'One-way journey' }
  ];

  // Features data
  features = [
    { icon: '🛡️', title: 'Safe & Secure', description: 'Verified drivers and 24/7 support' },
    { icon: '💰', title: 'Best Prices', description: 'Competitive rates with no hidden charges' },
    { icon: '⚡', title: 'Quick Booking', description: 'Book your ride in just a few clicks' },
    { icon: '🌟', title: '5-Star Service', description: 'Highly rated drivers and vehicles' }
  ];

  // Testimonials data
  testimonials = [
    { name: 'Rajesh Kumar', location: 'Mumbai', rating: 5, comment: 'Excellent service! Always on time and very professional drivers.' },
    { name: 'Priya Sharma', location: 'Delhi', rating: 5, comment: 'Great app, easy to use and very reliable. Highly recommended!' },
    { name: 'Amit Singh', location: 'Bangalore', rating: 5, comment: 'Best ride-sharing service in the city. Clean cars and friendly drivers.' }
  ];

  ngOnInit(): void {
    // Load selected service type and vehicle type from session storage
    const savedServiceType = sessionStorage.getItem('selectedServiceType');
    const savedVehicleType = sessionStorage.getItem('selectedVehicleType');
    
    if (savedServiceType) {
      this.selectedServiceType = savedServiceType;
    }
    if (savedVehicleType) {
      this.selectedVehicleType = savedVehicleType;
    }

    // Set default date and time
    this.selectedDate = new Date().toISOString().split('T')[0];
    this.selectedTime = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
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

  onServiceTypeChange(): void {
    // Reset vehicle type when service type changes
    if (this.selectedServiceType === 'ride') {
      this.selectedVehicleType = 'auto';
    } else {
      this.selectedDuration = '1';
    }
  }

  onVehicleTypeChange(): void {
    // Vehicle type changed
  }

  onDurationChange(): void {
    // Duration changed
  }

  onTripTypeChange(): void {
    // Trip type changed
  }

  onOutstationDaysChange(): void {
    // Outstation days changed
  }

  onDropTypeChange(): void {
    // Drop type changed
  }

  updateEndDate(): void {
    if (this.startDate && this.selectedOutstationDays) {
      const start = new Date(this.startDate);
      const days = parseInt(this.selectedOutstationDays);
      const end = new Date(start.getTime() + (days * 24 * 60 * 60 * 1000));
      this.endDate = end.toISOString().split('T')[0];
    }
  }

  calculateEstimatedFare(): number {
    if (!this.pickupLocation || !this.dropoffLocation) {
      return 0;
    }

    if (this.selectedServiceType === 'ride') {
      const vehicle = this.vehicleTypes.find(v => v.id === this.selectedVehicleType);
      if (!vehicle) return 0;

      // Simple fare calculation (base fare + estimated distance)
      const basePrice = vehicle.baseFare;
      const estimatedDistance = 10; // Assume 10km average
      const distancePrice = estimatedDistance * vehicle.perKm;
      
      return Math.round(basePrice + distancePrice);
    } else {
      // Driver hiring calculation
      const duration = this.driverDurations.find(d => d.id === this.selectedDuration);
      if (!duration) return 0;

      let basePrice = duration.price;
      
      if (this.selectedTripType === 'outstation') {
        const days = parseInt(this.selectedOutstationDays);
        basePrice = basePrice * days;
        
        if (this.selectedDropType === 'oneway') {
          basePrice = basePrice * 0.7; // 30% discount for one-way
        }
      }
      
      return Math.round(basePrice);
    }
  }

  onBookRide(): void {
    if (!this.pickupLocation || !this.dropoffLocation) {
      alert('Please enter both pickup and dropoff locations');
      return;
    }
    
    const bookingData: any = {
      serviceType: this.selectedServiceType,
      pickup: this.pickupLocation,
      dropoff: this.dropoffLocation,
      date: this.selectedDate,
      time: this.selectedTime,
      numberOfHours: this.numberOfHours,
      estimatedFare: this.calculateEstimatedFare()
    };

    if (this.selectedServiceType === 'ride') {
      bookingData.vehicleType = this.selectedVehicleType;
    } else {
      bookingData.duration = this.selectedDuration;
      bookingData.tripType = this.selectedTripType;
      
      if (this.selectedTripType === 'outstation') {
        bookingData.outstationDays = this.selectedOutstationDays;
        bookingData.dropType = this.selectedDropType;
        bookingData.startDate = this.startDate;
        bookingData.endDate = this.endDate;
      }
    }
    
    // Save booking data to session storage
    sessionStorage.setItem('bookingDetails', JSON.stringify(bookingData));
    
    // Scroll to top before navigation
    window.scrollTo(0, 0);
    
    // Navigate to driver profile page
    this.router.navigate(['/customer/driver-profile']);
  }

  goBack(): void {
    this.router.navigate(['/customer']);
  }
}
