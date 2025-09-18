import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Driver } from '../driver/driver';
import { Passanger } from '../passenger/passenger';
import { Payment } from '../payment/payment';
import { Vehicle } from '../vehicle/vehicle';
import { Trip } from '../trip/trip';
import { Rating } from '../rating/rating';

interface DashboardStats {
  totalDrivers: number;
  activeDrivers: number;
  totalPassengers: number;
  activePassengers: number;
  totalTrips: number;
  completedTrips: number;
  totalRevenue: number;
  pendingPayments: number;
  totalVehicles: number;
  availableVehicles: number;
  averageRating: number;
  totalRatings: number;
}

interface TopDriver {
  id: number;
  name: string;
  trips: number;
  rating: number;
  revenue: number;
}

interface RecentTrip {
  id: string;
  passengerName: string;
  driverName: string;
  status: string;
  amount: number;
  date: string;
}

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, Driver, Passanger, Payment, Vehicle, Trip, Rating],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  currentView: string = 'dashboard';
  
  stats: DashboardStats = {
    totalDrivers: 0,
    activeDrivers: 0,
    totalPassengers: 0,
    activePassengers: 0,
    totalTrips: 0,
    completedTrips: 0,
    totalRevenue: 0,
    pendingPayments: 0,
    totalVehicles: 0,
    availableVehicles: 0,
    averageRating: 0,
    totalRatings: 0
  };

  topDrivers: TopDriver[] = [];
  recentTrips: RecentTrip[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    // Mock data - in real app, this would come from API calls
    this.stats = {
      totalDrivers: 45,
      activeDrivers: 38,
      totalPassengers: 1250,
      activePassengers: 1100,
      totalTrips: 3450,
      completedTrips: 3200,
      totalRevenue: 1250000,
      pendingPayments: 45000,
      totalVehicles: 52,
      availableVehicles: 35,
      averageRating: 4.6,
      totalRatings: 2800
    };

    this.topDrivers = [
      { id: 1, name: 'John Smith', trips: 245, rating: 4.9, revenue: 125000 },
      { id: 2, name: 'Sarah Johnson', trips: 198, rating: 4.8, revenue: 98000 },
      { id: 3, name: 'Mike Wilson', trips: 156, rating: 4.7, revenue: 78000 },
      { id: 4, name: 'Emily Davis', trips: 134, rating: 4.6, revenue: 67000 },
      { id: 5, name: 'David Brown', trips: 112, rating: 4.5, revenue: 56000 }
    ];

    this.recentTrips = [
      { id: 'T001', passengerName: 'Alice Johnson', driverName: 'John Smith', status: 'Completed', amount: 450, date: '2024-01-15' },
      { id: 'T002', passengerName: 'Bob Smith', driverName: 'Sarah Johnson', status: 'In Progress', amount: 320, date: '2024-01-15' },
      { id: 'T003', passengerName: 'Carol Williams', driverName: 'Mike Wilson', status: 'Completed', amount: 280, date: '2024-01-14' },
      { id: 'T004', passengerName: 'David Brown', driverName: 'Emily Davis', status: 'Pending', amount: 180, date: '2024-01-14' },
      { id: 'T005', passengerName: 'Emma Davis', driverName: 'David Brown', status: 'Completed', amount: 520, date: '2024-01-13' }
    ];
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed': return 'status-completed';
      case 'in progress': return 'status-progress';
      case 'pending': return 'status-pending';
      default: return 'status-default';
    }
  }

  showView(view: string): void {
    this.currentView = view;
  }

  isActiveView(view: string): boolean {
    return this.currentView === view;
  }

  logout(): void {
    // Clear login state
    sessionStorage.removeItem('isLoggedIn');
    localStorage.removeItem('rememberMe');
    localStorage.removeItem('userEmail');
    
    // Navigate back to login page
    this.router.navigate(['/login']);
  }
}
