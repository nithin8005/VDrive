import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationDropdownComponent } from '../../shared/navigation-dropdown/navigation-dropdown';
import { PassengerDetailComponent } from './passenger-detail/passenger-detail';

interface PassengerInfo {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  isActive: boolean;
  totalTrips: number;
  totalSpent: number;
  joinDate: string;
  preferredPaymentMethod: string;
  emergencyContact?: string;
  address?: string;
}

@Component({
  selector: 'app-passanger',
  imports: [CommonModule, FormsModule, NavigationDropdownComponent, PassengerDetailComponent],
  templateUrl: './passenger.html',
  styleUrl: './passenger.css'
})
export class Passanger implements OnInit {
  passengers: PassengerInfo[] = [];
  filteredPassengers: PassengerInfo[] = [];
  showAddModal: boolean = false;
  showEditModal: boolean = false;
  showDeleteModal: boolean = false;
  showPassengerDetail: boolean = false;
  selectedPassenger: PassengerInfo | null = null;
  searchTerm: string = '';
  filterStatus: string = 'all';
  sortBy: string = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';

  constructor(private router: Router) {}

  newPassenger: PassengerInfo = {
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    dateOfBirth: '',
    isActive: true,
    totalTrips: 0,
    totalSpent: 0,
    joinDate: new Date().toISOString().split('T')[0],
    preferredPaymentMethod: 'Credit Card',
    emergencyContact: '',
    address: ''
  };

  ngOnInit(): void {
    this.loadMockData();
    this.filterPassengers();
  }

  loadMockData(): void {
    this.passengers = [
      {
        id: 1,
        firstName: 'Nithin',
        lastName: 'R',
        email: 'alice.johnson@email.com',
        phoneNumber: '1234567890',
        dateOfBirth: '1990-05-15',
        isActive: true,
        totalTrips: 45,
        totalSpent: 103812.25,
        joinDate: '2023-01-10',
        preferredPaymentMethod: 'Credit Card',
        emergencyContact: '9876543210',
        address: '123 Main St, City, State'
      },
      {
        id: 2,
        firstName: 'Akash',
        lastName: 'C R',
        email: 'bob.smith@email.com',
        phoneNumber: '2345678901',
        dateOfBirth: '1985-08-22',
        isActive: true,
        totalTrips: 32,
        totalSpent: 73911.50,
        joinDate: '2023-02-15',
        preferredPaymentMethod: 'PayPal',
        emergencyContact: '8765432109',
        address: '456 Oak Ave, City, State'
      },
      {
        id: 3,
        firstName: 'Carol',
        lastName: 'Williams',
        email: 'carol.williams@email.com',
        phoneNumber: '3456789012',
        dateOfBirth: '1992-12-03',
        isActive: false,
        totalTrips: 18,
        totalSpent: 37370.75,
        joinDate: '2023-03-20',
        preferredPaymentMethod: 'Debit Card',
        emergencyContact: '7654321098',
        address: '789 Pine Rd, City, State'
      },
      {
        id: 4,
        firstName: 'David',
        lastName: 'Brown',
        email: 'david.brown@email.com',
        phoneNumber: '4567890123',
        dateOfBirth: '1988-07-11',
        isActive: true,
        totalTrips: 67,
        totalSpent: 156870.00,
        joinDate: '2022-11-05',
        preferredPaymentMethod: 'Credit Card',
        emergencyContact: '6543210987',
        address: '321 Elm St, City, State'
      },
      {
        id: 5,
        firstName: 'Emma',
        lastName: 'Davis',
        email: 'emma.davis@email.com',
        phoneNumber: '5678901234',
        dateOfBirth: '1995-04-18',
        isActive: true,
        totalTrips: 28,
        totalSpent: 59784.90,
        joinDate: '2023-04-12',
        preferredPaymentMethod: 'Apple Pay',
        emergencyContact: '5432109876',
        address: '654 Maple Dr, City, State'
      }
    ];
  }

  filterPassengers(): void {
    let filtered = [...this.passengers];

    // Filter by search term
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(passenger => 
        passenger.firstName.toLowerCase().includes(term) ||
        passenger.lastName.toLowerCase().includes(term) ||
        passenger.email.toLowerCase().includes(term) ||
        passenger.phoneNumber.includes(term) ||
        (passenger.address && passenger.address.toLowerCase().includes(term))
      );
    }

    // Filter by status
    if (this.filterStatus !== 'all') {
      const isActive = this.filterStatus === 'active';
      filtered = filtered.filter(passenger => passenger.isActive === isActive);
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (this.sortBy) {
        case 'name':
          aValue = `${a.firstName} ${a.lastName}`;
          bValue = `${b.firstName} ${b.lastName}`;
          break;
        case 'email':
          aValue = a.email;
          bValue = b.email;
          break;
        case 'trips':
          aValue = a.totalTrips;
          bValue = b.totalTrips;
          break;
        case 'spent':
          aValue = a.totalSpent;
          bValue = b.totalSpent;
          break;
        case 'joinDate':
          aValue = new Date(a.joinDate);
          bValue = new Date(b.joinDate);
          break;
        default:
          aValue = a.firstName;
          bValue = b.firstName;
      }

      if (aValue < bValue) return this.sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return this.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    this.filteredPassengers = filtered;
  }

  onSearchChange(): void {
    this.filterPassengers();
  }

  onFilterChange(): void {
    this.filterPassengers();
  }

  onSortChange(): void {
    this.filterPassengers();
  }

  toggleSortOrder(): void {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.filterPassengers();
  }

  openAddModal(): void {
    this.newPassenger = {
      id: 0,
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      dateOfBirth: '',
      isActive: true,
      totalTrips: 0,
      totalSpent: 0,
      joinDate: new Date().toISOString().split('T')[0],
      preferredPaymentMethod: 'Credit Card',
      emergencyContact: '',
      address: ''
    };
    this.showAddModal = true;
  }

  openEditModal(passenger: PassengerInfo): void {
    this.selectedPassenger = { ...passenger };
    this.showEditModal = true;
  }

  openDeleteModal(passenger: PassengerInfo): void {
    this.selectedPassenger = passenger;
    this.showDeleteModal = true;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.showDeleteModal = false;
    this.showPassengerDetail = false;
    this.selectedPassenger = null;
  }

  openPassengerDetail(passenger: PassengerInfo): void {
    this.selectedPassenger = passenger;
    this.showPassengerDetail = true;
  }

  addPassenger(): void {
    if (this.newPassenger.firstName && this.newPassenger.lastName && this.newPassenger.email) {
      this.newPassenger.id = Math.max(...this.passengers.map(p => p.id)) + 1;
      this.passengers.push({ ...this.newPassenger });
      this.filterPassengers();
      this.closeModals();
    }
  }

  updatePassenger(): void {
    if (this.selectedPassenger) {
      const index = this.passengers.findIndex(p => p.id === this.selectedPassenger!.id);
      if (index !== -1) {
        this.passengers[index] = { ...this.selectedPassenger };
        this.filterPassengers();
        this.closeModals();
      }
    }
  }

  deletePassenger(): void {
    if (this.selectedPassenger) {
      this.passengers = this.passengers.filter(p => p.id !== this.selectedPassenger!.id);
      this.filterPassengers();
      this.closeModals();
    }
  }

  togglePassengerStatus(passenger: PassengerInfo): void {
    passenger.isActive = !passenger.isActive;
    this.filterPassengers();
  }

  getStatusBadgeClass(isActive: boolean): string {
    return isActive ? 'status-active' : 'status-inactive';
  }

  getStatusText(isActive: boolean): string {
    return isActive ? 'Active' : 'Inactive';
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  }

  getActivePassengersCount(): number {
    return this.passengers.filter(p => p.isActive).length;
  }

  getTotalRevenue(): string {
    const total = this.passengers.reduce((sum, p) => sum + p.totalSpent, 0);
    return this.formatCurrency(total);
  }

  getTotalTrips(): number {
    return this.passengers.reduce((sum, p) => sum + p.totalTrips, 0);
  }

  getAverageSpending(): string {
    if (this.passengers.length === 0) return this.formatCurrency(0);
    const total = this.passengers.reduce((sum, p) => sum + p.totalSpent, 0);
    return this.formatCurrency(total / this.passengers.length);
  }

  onAddButtonClick(): void {
    this.openAddModal();
  }
}
