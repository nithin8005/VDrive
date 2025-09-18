import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { BookingService } from '../../../../service/booking.service';

@Component({
  selector: 'app-quick-book',
  imports: [CommonModule, FormsModule],
  templateUrl: './quick-book.html',
  styleUrl: './quick-book.css'
})
export class QuickBookComponent implements OnInit {
  // Form data
  pickupLocation: string = '';
  dropoffLocation: string = '';
  selectedVehicle: any = null;
  vehicleType: string = '';
  
  // Searching state
  isSearching: boolean = false;
  searchProgress: number = 0;
  searchCompleted: boolean = false;

  // Vehicle types data
  vehicleTypes = [
    { id: 'auto', name: 'Auto Rickshaw', icon: '🛺', baseFare: 30, perKm: 12 },
    { id: 'bike', name: 'Bike Taxi', icon: '🏍️', baseFare: 25, perKm: 8 },
    { id: 'car', name: 'Car', icon: '🚗', baseFare: 50, perKm: 15 },
    { id: 'suv', name: 'SUV', icon: '🚙', baseFare: 80, perKm: 20 }
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    // Get vehicle type from route parameters
    this.route.params.subscribe(params => {
      this.vehicleType = params['vehicleType'];
      this.selectedVehicle = this.vehicleTypes.find(v => v.id === this.vehicleType);
      
      if (!this.selectedVehicle) {
        // If invalid vehicle type, redirect to home
        this.router.navigate(['/customer']);
      }
    });
  }

  // Method to calculate fare
  calculateFare(): number {
    if (!this.selectedVehicle || !this.pickupLocation || !this.dropoffLocation) {
      return 0;
    }
    
    // Simple fare calculation (in real app, this would use distance API)
    const estimatedDistance = 5; // km
    return this.selectedVehicle.baseFare + (estimatedDistance * this.selectedVehicle.perKm);
  }

  // Method to submit booking
  submitBooking(): void {
    if (!this.pickupLocation || !this.dropoffLocation) {
      alert('Please enter both pickup and dropoff locations');
      return;
    }
    
    const bookingData = {
      customerName: 'Customer', // In real app, get from user profile
      customerPhone: '+91 98765 43210', // In real app, get from user profile
      pickupLocation: this.pickupLocation,
      dropoffLocation: this.dropoffLocation,
      vehicleType: this.selectedVehicle.id,
      vehicleName: this.selectedVehicle.name,
      estimatedFare: this.calculateFare(),
      distance: 5, // In real app, calculate actual distance
      estimatedDuration: 20 // In real app, calculate based on distance and traffic
    };
    
    console.log('Quick book submitted:', bookingData);
    
    // Create booking in the system
    const newBooking = this.bookingService.createBooking(bookingData);
    console.log('Booking created:', newBooking);
    
    // Store booking data
    sessionStorage.setItem('selectedServiceType', 'ride');
    sessionStorage.setItem('selectedVehicleType', this.selectedVehicle.id);
    sessionStorage.setItem('pickupLocation', this.pickupLocation);
    sessionStorage.setItem('dropoffLocation', this.dropoffLocation);
    
    // Start searching for drivers
    this.startSearching();
  }

  // Method to start searching for drivers
  startSearching(): void {
    this.isSearching = true;
    this.searchProgress = 0;
    this.searchCompleted = false;
    
    // Simulate search progress
    const searchInterval = setInterval(() => {
      this.searchProgress += Math.random() * 15; // Random progress increment
      
      if (this.searchProgress >= 100) {
        this.searchProgress = 100;
        clearInterval(searchInterval);
        
        // Search completed - stay on the same page
        this.searchCompleted = true;
        console.log('Search completed successfully!');
      }
    }, 200);
  }

  // Method to get rounded progress for display
  getRoundedProgress(): number {
    return Math.round(this.searchProgress);
  }

  // Method to reset search and go back to form
  resetSearch(): void {
    this.isSearching = false;
    this.searchProgress = 0;
    this.searchCompleted = false;
  }

  // Method to view available drivers (placeholder)
  viewDrivers(): void {
    console.log('View drivers functionality - to be implemented');
    // You can add driver listing functionality here
  }

  // Method to go back to home
  goBack(): void {
    this.router.navigate(['/customer']);
  }
}
