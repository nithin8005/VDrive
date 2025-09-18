import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class CustomerHomeComponent implements OnInit {
  constructor(private router: Router) {}
  
  // Navigation bar visibility
  isHeaderVisible = true;
  lastScrollTop = 0;
  
  // Booking form data
  pickupLocation: string = '';
  dropoffLocation: string = '';
  selectedServiceType: string = 'ride'; // 'ride' or 'driver'
  selectedVehicleType: string = 'auto';
  selectedDate: string = '';
  selectedTime: string = '';
  selectedDuration: string = '1'; // for driver hiring
  selectedTripType: string = 'local'; // 'local', 'outstation', 'roundtrip'
  selectedOutstationDays: string = '1'; // for outstation trips
  selectedDropType: string = 'regular'; // 'regular', 'oneway'
  startDate: string = '';
  endDate: string = '';
  
  // Quick book feature - removed inline form, now navigates to separate page
  
  // Service types
  serviceTypes = [
    { id: 'ride', name: 'Book a Ride', icon: '🚗', description: 'Ride with our vehicles' },
    { id: 'driver', name: 'Hire a Driver', icon: '👨‍💼', description: 'Driver for your own car • Click to continue' }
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
    { id: 'local', name: 'Local City', icon: '🏙️', description: 'Within city limits' },
    { id: 'outstation', name: 'Outstation', icon: '🛣️', description: 'Inter-city travel' },
    { id: 'roundtrip', name: 'Round Trip', icon: '🔄', description: 'Return journey included' }
  ];

  // Outstation day options
  outstationDays = [
    { id: '1', name: '1 Day', price: 1.0, description: 'Same day return' },
    { id: '2', name: '2 Days', price: 1.8, description: '2 days service' },
    { id: '3', name: '3 Days', price: 2.5, description: '3 days service' },
    { id: '4', name: '4 Days', price: 3.2, description: '4 days service' },
    { id: '5', name: '5 Days', price: 4.0, description: '5 days service' },
    { id: '7', name: '1 Week', price: 5.5, description: '7 days service' }
  ];

  // Drop type options
  dropTypes = [
    { id: 'regular', name: 'Regular Drop', icon: '📍', description: 'Standard pickup and drop' },
    { id: 'oneway', name: 'One Way Drop', icon: '➡️', description: 'One way journey only' }
  ];

  // Features
  features = [
    {
      icon: '🛡️',
      title: 'Safe & Secure',
      description: 'Verified drivers and 24/7 safety support'
    },
    {
      icon: '💰',
      title: 'Affordable Rides',
      description: 'Transparent pricing with no hidden charges'
    },
    {
      icon: '⚡',
      title: 'Quick Booking',
      description: 'Book a ride in just a few taps'
    },
    {
      icon: '⭐',
      title: 'Rated Drivers',
      description: 'All drivers are rated and verified'
    }
  ];

  // Testimonials
  testimonials = [
    {
      name: 'Rajesh Kumar',
      rating: 5,
      comment: 'Great service! Always on time and drivers are very professional.',
      location: 'Mumbai'
    },
    {
      name: 'Priya Sharma',
      rating: 5,
      comment: 'Love the app interface. Booking is so easy and convenient.',
      location: 'Delhi'
    },
    {
      name: 'Amit Singh',
      rating: 5,
      comment: 'Best ride-sharing app in the city. Highly recommended!',
      location: 'Bangalore'
    }
  ];

  ngOnInit(): void {
    console.log('Home component initialized');
    console.log('Service types:', this.serviceTypes);
    console.log('Initial selected service type:', this.selectedServiceType);
    console.log('Vehicle types:', this.vehicleTypes);
    console.log('Should show vehicle options:', this.selectedServiceType === 'ride');
    this.setDefaultDateTime();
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

  setDefaultDateTime(): void {
    const now = new Date();
    this.selectedDate = now.toISOString().split('T')[0];
    this.selectedTime = now.toTimeString().slice(0, 5);
    this.startDate = now.toISOString().split('T')[0];
    this.endDate = now.toISOString().split('T')[0];
  }

  onServiceSelect(serviceId: string): void {
    console.log('Service selected:', serviceId);
    console.log('Current selectedServiceType before change:', this.selectedServiceType);
    this.selectedServiceType = serviceId;
    console.log('Current selectedServiceType after change:', this.selectedServiceType);
    
    // Reset selections when service type changes
    if (this.selectedServiceType === 'ride') {
      this.selectedVehicleType = 'auto';
      console.log('Ride service selected, showing vehicle options');
      console.log('selectedVehicleType set to:', this.selectedVehicleType);
      // Don't auto-navigate for ride service, let user choose vehicle first
    } else {
      this.selectedDuration = '1';
      this.selectedTripType = 'local';
      console.log('Driver service selected, navigating to booking');
      // Auto-navigate to booking page for driver service
      this.navigateToBooking();
    }
  }

  onServiceTypeChange(): void {
    // Reset selections when service type changes
    if (this.selectedServiceType === 'ride') {
      this.selectedVehicleType = 'auto';
    } else {
      this.selectedDuration = '1';
      this.selectedTripType = 'local';
    }
  }

  onVehicleTypeChange(): void {
    // Calculate estimated fare when vehicle type changes
    this.calculateEstimatedFare();
  }

  onDurationChange(): void {
    // Calculate estimated fare when duration changes
    this.calculateEstimatedFare();
  }

  onTripTypeChange(): void {
    // Reset outstation selections when trip type changes
    if (this.selectedTripType === 'outstation') {
      this.selectedOutstationDays = '1';
      this.selectedDropType = 'regular';
    }
    this.calculateEstimatedFare();
  }

  onOutstationDaysChange(): void {
    // Update end date based on selected days
    this.updateEndDate();
    this.calculateEstimatedFare();
  }

  onDropTypeChange(): void {
    this.calculateEstimatedFare();
  }

  updateEndDate(): void {
    if (this.selectedTripType === 'outstation' && this.startDate) {
      const start = new Date(this.startDate);
      const days = parseInt(this.selectedOutstationDays);
      const end = new Date(start);
      end.setDate(start.getDate() + days - 1);
      this.endDate = end.toISOString().split('T')[0];
    }
  }

  isBookingFormActive(): boolean {
    return !!(this.pickupLocation || this.dropoffLocation);
  }

  calculateEstimatedFare(): number {
    if (this.selectedServiceType === 'ride') {
      // Ride booking calculation
      const selectedVehicle = this.vehicleTypes.find(v => v.id === this.selectedVehicleType);
      if (!selectedVehicle || !this.pickupLocation || !this.dropoffLocation) {
        return 0;
      }
      
      // Simple fare calculation (in real app, this would use distance API)
      const estimatedDistance = 5; // km
      return selectedVehicle.baseFare + (estimatedDistance * selectedVehicle.perKm);
    } else {
      // Driver hiring calculation
      const selectedDuration = this.driverDurations.find(d => d.id === this.selectedDuration);
      if (!selectedDuration) {
        return 0;
      }
      
      let basePrice = selectedDuration.price;
      
      // Add trip type multiplier
      if (this.selectedTripType === 'outstation') {
        const selectedDays = this.outstationDays.find(d => d.id === this.selectedOutstationDays);
        if (selectedDays) {
          basePrice *= selectedDays.price; // Multiply by day multiplier
        }
        
        // Add drop type multiplier
        if (this.selectedDropType === 'oneway') {
          basePrice *= 0.7; // 30% discount for one way
        }
      } else if (this.selectedTripType === 'roundtrip') {
        basePrice *= 1.8; // 80% extra for round trip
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
    
    // Navigate to booking confirmation or process booking
    console.log('Booking service:', bookingData);
    
    // Show success message
    const serviceName = this.selectedServiceType === 'ride' ? 'Ride' : 'Driver';
    alert(`${serviceName} booking request submitted successfully!`);
  }

  onQuickBook(vehicleType: string): void {
    console.log('Quick book vehicle selected:', vehicleType);
    
    // Navigate to the separate quick book page
    this.router.navigate(['/customer/quick-book', vehicleType]);
  }

  navigateToBooking(): void {
    console.log('Navigating to booking page with service:', this.selectedServiceType, 'vehicle:', this.selectedVehicleType);
    // Store the selected service type and vehicle type in session storage
    sessionStorage.setItem('selectedServiceType', this.selectedServiceType);
    sessionStorage.setItem('selectedVehicleType', this.selectedVehicleType);
    
    // Navigate to booking details page
    this.router.navigate(['/customer/booking']);
  }
}
