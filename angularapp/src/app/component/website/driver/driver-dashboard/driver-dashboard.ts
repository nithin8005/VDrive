import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { BookingService, Booking } from '../../../../service/booking.service';

@Component({
  selector: 'app-driver-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './driver-dashboard.html',
  styleUrl: './driver-dashboard.css'
})
export class DriverDashboardComponent implements OnInit, OnDestroy {
  // Driver info
  driverName: string = 'Rajesh Kumar';
  driverRating: number = 4.8;
  totalRides: number = 1247;
  onlineStatus: boolean = true;
  
  // Bookings
  bookings: Booking[] = [];
  filteredBookings: Booking[] = [];
  selectedBooking: Booking | null = null;
  
  // Filters
  statusFilter: string = 'all';
  vehicleFilter: string = 'all';
  
  // Stats
  todayEarnings: number = 0;
  todayRides: number = 0;
  weeklyEarnings: number = 0;
  
  // Subscriptions
  private bookingSubscription: Subscription = new Subscription();

  constructor(
    private router: Router,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.loadBookings();
    this.calculateStats();
    this.startBookingSimulation();
  }

  ngOnDestroy(): void {
    this.bookingSubscription.unsubscribe();
  }

  // Load bookings from service
  loadBookings(): void {
    this.bookingSubscription = this.bookingService.getAllBookings().subscribe(bookings => {
      this.bookings = bookings;
      this.filterBookings();
    });
  }

  // Start booking simulation for demo
  startBookingSimulation(): void {
    this.bookingService.startBookingSimulation();
  }

  // Calculate driver stats
  calculateStats(): void {
    this.todayEarnings = 1250;
    this.todayRides = 8;
    this.weeklyEarnings = 8750;
  }

  // Toggle online status
  toggleOnlineStatus(): void {
    this.onlineStatus = !this.onlineStatus;
    console.log('Driver status:', this.onlineStatus ? 'Online' : 'Offline');
  }

  // Filter bookings
  filterBookings(): void {
    this.filteredBookings = this.bookings.filter(booking => {
      const statusMatch = this.statusFilter === 'all' || booking.status === this.statusFilter;
      const vehicleMatch = this.vehicleFilter === 'all' || booking.vehicleType === this.vehicleFilter;
      return statusMatch && vehicleMatch;
    });
  }

  // Accept booking
  acceptBooking(booking: Booking): void {
    const success = this.bookingService.acceptBooking(booking.id, 'DR001', this.driverName);
    if (success) {
      this.selectedBooking = booking;
      console.log('Booking accepted:', booking.id);
    }
  }

  // Start ride
  startRide(booking: Booking): void {
    const success = this.bookingService.startRide(booking.id);
    if (success) {
      console.log('Ride started:', booking.id);
    }
  }

  // Complete ride
  completeRide(booking: Booking): void {
    const success = this.bookingService.completeRide(booking.id);
    if (success) {
      this.todayRides++;
      this.todayEarnings += booking.estimatedFare;
      this.selectedBooking = null;
      console.log('Ride completed:', booking.id);
    }
  }

  // Cancel booking
  cancelBooking(booking: Booking): void {
    const success = this.bookingService.cancelBooking(booking.id);
    if (success) {
      this.selectedBooking = null;
      console.log('Booking cancelled:', booking.id);
    }
  }

  // View booking details
  viewBookingDetails(booking: Booking): void {
    this.selectedBooking = booking;
  }

  // Close booking details
  closeBookingDetails(): void {
    this.selectedBooking = null;
  }

  // Get status color
  getStatusColor(status: string): string {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'accepted': return '#3b82f6';
      case 'in-progress': return '#8b5cf6';
      case 'completed': return '#10b981';
      case 'cancelled': return '#ef4444';
      default: return '#6b7280';
    }
  }

  // Get status text
  getStatusText(status: string): string {
    switch (status) {
      case 'pending': return 'Pending';
      case 'accepted': return 'Accepted';
      case 'in-progress': return 'In Progress';
      case 'completed': return 'Completed';
      case 'cancelled': return 'Cancelled';
      default: return 'Unknown';
    }
  }

  // Get vehicle icon
  getVehicleIcon(vehicleType: string): string {
    switch (vehicleType) {
      case 'auto': return '🛺';
      case 'bike': return '🏍️';
      case 'car': return '🚗';
      case 'suv': return '🚙';
      default: return '🚗';
    }
  }

  // Logout
  logout(): void {
    this.router.navigate(['/driver/login']);
  }
}
