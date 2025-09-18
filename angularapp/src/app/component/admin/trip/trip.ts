import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationDropdownComponent } from '../../shared/navigation-dropdown/navigation-dropdown';
import { TripDetailComponent } from './trip-detail/trip-detail';

interface TripInfo {
  id: number;
  tripId: string;
  passengerId: number;
  passengerName: string;
  driverId: number;
  driverName: string;
  vehicleId: string;
  vehicleInfo: string;
  pickupLocation: string;
  dropoffLocation: string;
  distance: number;
  duration: number;
  fare: number;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  tripType: 'standard' | 'premium' | 'shared';
  scheduledTime: string;
  actualStartTime?: string;
  actualEndTime?: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  rating?: number;
  notes?: string;
  createdAt: string;
}

@Component({
  selector: 'app-trip',
  imports: [CommonModule, FormsModule, NavigationDropdownComponent, TripDetailComponent],
  templateUrl: './trip.html',
  styleUrl: './trip.css'
})
export class Trip implements OnInit {
  trips: TripInfo[] = [];
  filteredTrips: TripInfo[] = [];
  showAddModal: boolean = false;
  showEditModal: boolean = false;
  showDeleteModal: boolean = false;
  showTripDetail: boolean = false;
  selectedTrip: TripInfo | null = null;
  searchTerm: string = '';
  filterStatus: string = 'all';
  filterType: string = 'all';
  sortBy: string = 'scheduledTime';
  sortOrder: 'asc' | 'desc' = 'desc';

  constructor(private router: Router) {}

  newTrip: TripInfo = {
    id: 0,
    tripId: '',
    passengerId: 0,
    passengerName: '',
    driverId: 0,
    driverName: '',
    vehicleId: '',
    vehicleInfo: '',
    pickupLocation: '',
    dropoffLocation: '',
    distance: 0,
    duration: 0,
    fare: 0,
    status: 'scheduled',
    tripType: 'standard',
    scheduledTime: new Date().toISOString().slice(0, 16),
    actualStartTime: '',
    actualEndTime: '',
    paymentStatus: 'pending',
    rating: 0,
    notes: '',
    createdAt: new Date().toISOString().split('T')[0]
  };

  ngOnInit(): void {
    this.loadMockData();
    this.filterTrips();
  }

  loadMockData(): void {
    this.trips = [
      {
        id: 1,
        tripId: 'TR-001',
        passengerId: 1,
        passengerName: 'Nithin R',
        driverId: 1,
        driverName: 'Rajesh Kumar',
        vehicleId: 'VH-001',
        vehicleInfo: 'Toyota Camry (KA-01-AB-1234)',
        pickupLocation: 'Bangalore Airport',
        dropoffLocation: 'MG Road, Bangalore',
        distance: 35.5,
        duration: 45,
        fare: 850.00,
        status: 'completed',
        tripType: 'standard',
        scheduledTime: '2024-01-15T10:00',
        actualStartTime: '2024-01-15T10:05',
        actualEndTime: '2024-01-15T10:50',
        paymentStatus: 'completed',
        rating: 4.5,
        notes: 'Smooth ride, driver was punctual',
        createdAt: '2024-01-15'
      },
      {
        id: 2,
        tripId: 'TR-002',
        passengerId: 2,
        passengerName: 'Akash C R',
        driverId: 2,
        driverName: 'Suresh Patel',
        vehicleId: 'VH-002',
        vehicleInfo: 'Honda City (KA-02-CD-5678)',
        pickupLocation: 'Koramangala, Bangalore',
        dropoffLocation: 'Whitefield, Bangalore',
        distance: 28.2,
        duration: 55,
        fare: 650.00,
        status: 'in_progress',
        tripType: 'premium',
        scheduledTime: '2024-01-16T14:30',
        actualStartTime: '2024-01-16T14:35',
        actualEndTime: '',
        paymentStatus: 'pending',
        rating: 0,
        notes: 'Premium ride with extra comfort',
        createdAt: '2024-01-16'
      },
      {
        id: 3,
        tripId: 'TR-003',
        passengerId: 3,
        passengerName: 'Carol Williams',
        driverId: 3,
        driverName: 'Amit Singh',
        vehicleId: 'VH-003',
        vehicleInfo: 'Maruti Swift (KA-03-EF-9012)',
        pickupLocation: 'Indiranagar, Bangalore',
        dropoffLocation: 'Electronic City, Bangalore',
        distance: 22.8,
        duration: 40,
        fare: 480.00,
        status: 'scheduled',
        tripType: 'shared',
        scheduledTime: '2024-01-17T09:00',
        actualStartTime: '',
        actualEndTime: '',
        paymentStatus: 'pending',
        rating: 0,
        notes: 'Shared ride to reduce cost',
        createdAt: '2024-01-16'
      },
      {
        id: 4,
        tripId: 'TR-004',
        passengerId: 4,
        passengerName: 'David Brown',
        driverId: 1,
        driverName: 'Rajesh Kumar',
        vehicleId: 'VH-001',
        vehicleInfo: 'Toyota Camry (KA-01-AB-1234)',
        pickupLocation: 'Cubbon Park, Bangalore',
        dropoffLocation: 'UB City, Bangalore',
        distance: 8.5,
        duration: 20,
        fare: 200.00,
        status: 'cancelled',
        tripType: 'standard',
        scheduledTime: '2024-01-15T16:00',
        actualStartTime: '',
        actualEndTime: '',
        paymentStatus: 'failed',
        rating: 0,
        notes: 'Trip cancelled by passenger',
        createdAt: '2024-01-15'
      },
      {
        id: 5,
        tripId: 'TR-005',
        passengerId: 5,
        passengerName: 'Emma Davis',
        driverId: 4,
        driverName: 'Vikram Sharma',
        vehicleId: 'VH-004',
        vehicleInfo: 'Hyundai Creta (KA-04-GH-3456)',
        pickupLocation: 'Marathahalli, Bangalore',
        dropoffLocation: 'Hebbal, Bangalore',
        distance: 18.3,
        duration: 35,
        fare: 420.00,
        status: 'completed',
        tripType: 'standard',
        scheduledTime: '2024-01-16T11:15',
        actualStartTime: '2024-01-16T11:20',
        actualEndTime: '2024-01-16T11:55',
        paymentStatus: 'completed',
        rating: 5.0,
        notes: 'Excellent service, highly recommended',
        createdAt: '2024-01-16'
      }
    ];
  }

  filterTrips(): void {
    let filtered = [...this.trips];

    // Filter by search term
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(trip => 
        trip.tripId.toLowerCase().includes(term) ||
        trip.passengerName.toLowerCase().includes(term) ||
        trip.driverName.toLowerCase().includes(term) ||
        trip.pickupLocation.toLowerCase().includes(term) ||
        trip.dropoffLocation.toLowerCase().includes(term) ||
        trip.vehicleInfo.toLowerCase().includes(term)
      );
    }

    // Filter by status
    if (this.filterStatus !== 'all') {
      filtered = filtered.filter(trip => trip.status === this.filterStatus);
    }

    // Filter by trip type
    if (this.filterType !== 'all') {
      filtered = filtered.filter(trip => trip.tripType === this.filterType);
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (this.sortBy) {
        case 'scheduledTime':
          aValue = new Date(a.scheduledTime);
          bValue = new Date(b.scheduledTime);
          break;
        case 'fare':
          aValue = a.fare;
          bValue = b.fare;
          break;
        case 'distance':
          aValue = a.distance;
          bValue = b.distance;
          break;
        case 'status':
          aValue = a.status;
          bValue = b.status;
          break;
        case 'passenger':
          aValue = a.passengerName;
          bValue = b.passengerName;
          break;
        case 'driver':
          aValue = a.driverName;
          bValue = b.driverName;
          break;
        default:
          aValue = new Date(a.scheduledTime);
          bValue = new Date(b.scheduledTime);
      }

      if (aValue < bValue) return this.sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return this.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    this.filteredTrips = filtered;
  }

  onSearchChange(): void {
    this.filterTrips();
  }

  onFilterChange(): void {
    this.filterTrips();
  }

  onSortChange(): void {
    this.filterTrips();
  }

  toggleSortOrder(): void {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.filterTrips();
  }

  openAddModal(): void {
    this.newTrip = {
      id: 0,
      tripId: this.generateTripId(),
      passengerId: 0,
      passengerName: '',
      driverId: 0,
      driverName: '',
      vehicleId: '',
      vehicleInfo: '',
      pickupLocation: '',
      dropoffLocation: '',
      distance: 0,
      duration: 0,
      fare: 0,
      status: 'scheduled',
      tripType: 'standard',
      scheduledTime: new Date().toISOString().slice(0, 16),
      actualStartTime: '',
      actualEndTime: '',
      paymentStatus: 'pending',
      rating: 0,
      notes: '',
      createdAt: new Date().toISOString().split('T')[0]
    };
    this.showAddModal = true;
  }

  openEditModal(trip: TripInfo): void {
    this.selectedTrip = { ...trip };
    this.showEditModal = true;
  }

  openDeleteModal(trip: TripInfo): void {
    this.selectedTrip = trip;
    this.showDeleteModal = true;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.showDeleteModal = false;
    this.showTripDetail = false;
    this.selectedTrip = null;
  }

  openTripDetail(trip: TripInfo): void {
    this.selectedTrip = trip;
    this.showTripDetail = true;
  }

  addTrip(): void {
    if (this.newTrip.passengerName && this.newTrip.driverName && this.newTrip.pickupLocation && this.newTrip.dropoffLocation) {
      this.newTrip.id = Math.max(...this.trips.map(t => t.id)) + 1;
      this.trips.push({ ...this.newTrip });
      this.filterTrips();
      this.closeModals();
    }
  }

  updateTrip(): void {
    if (this.selectedTrip) {
      const index = this.trips.findIndex(t => t.id === this.selectedTrip!.id);
      if (index !== -1) {
        this.trips[index] = { ...this.selectedTrip };
        this.filterTrips();
        this.closeModals();
      }
    }
  }

  deleteTrip(): void {
    if (this.selectedTrip) {
      this.trips = this.trips.filter(t => t.id !== this.selectedTrip!.id);
      this.filterTrips();
      this.closeModals();
    }
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'scheduled': return 'status-scheduled';
      case 'in_progress': return 'status-in-progress';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-scheduled';
    }
  }

  getStatusText(status: string): string {
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  getTypeBadgeClass(type: string): string {
    switch (type) {
      case 'standard': return 'type-standard';
      case 'premium': return 'type-premium';
      case 'shared': return 'type-shared';
      default: return 'type-standard';
    }
  }

  getPaymentBadgeClass(status: string): string {
    switch (status) {
      case 'completed': return 'payment-completed';
      case 'pending': return 'payment-pending';
      case 'failed': return 'payment-failed';
      default: return 'payment-pending';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  }

  formatDuration(minutes: number): string {
    if (minutes < 60) {
      return `${minutes}m`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  }

  generateTripId(): string {
    const timestamp = Date.now();
    return `TR-${timestamp.toString().slice(-3)}`;
  }

  getTotalTrips(): number {
    return this.trips.length;
  }

  getCompletedTrips(): number {
    return this.trips.filter(t => t.status === 'completed').length;
  }

  getInProgressTrips(): number {
    return this.trips.filter(t => t.status === 'in_progress').length;
  }

  getScheduledTrips(): number {
    return this.trips.filter(t => t.status === 'scheduled').length;
  }

  getCancelledTrips(): number {
    return this.trips.filter(t => t.status === 'cancelled').length;
  }

  getTotalRevenue(): string {
    const total = this.trips
      .filter(t => t.status === 'completed')
      .reduce((sum, t) => sum + t.fare, 0);
    return this.formatCurrency(total);
  }

  getAverageRating(): number {
    const completedTrips = this.trips.filter(t => t.status === 'completed' && (t.rating || 0) > 0);
    if (completedTrips.length === 0) return 0;
    const total = completedTrips.reduce((sum, t) => sum + (t.rating || 0), 0);
    return Math.round((total / completedTrips.length) * 10) / 10;
  }

  onAddButtonClick(): void {
    this.openAddModal();
  }

  cancelTrip(trip: TripInfo): void {
    if (trip) {
      trip.status = 'cancelled';
      this.filterTrips();
      this.closeModals();
    }
  }

  completeTrip(trip: TripInfo): void {
    if (trip) {
      trip.status = 'completed';
      trip.actualEndTime = new Date().toISOString();
      this.filterTrips();
      this.closeModals();
    }
  }
}