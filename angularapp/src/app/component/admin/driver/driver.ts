import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationDropdownComponent } from '../../shared/navigation-dropdown/navigation-dropdown';
import { DriverDetailComponent } from './driver-detail/driver-detail';

interface DriverInfo {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  licenseNumber: string;
  licenseExpiryDate: string;
  isActive: boolean;
  rating: number;
  totalTrips: number;
  joinDate: string;
  address?: string;
  emergencyContact?: string;
  vehicleAssigned?: string;
  totalEarnings?: number;
  lastTripDate?: string;
  averageRating?: number;
  completedTrips?: number;
  cancelledTrips?: number;
  profileImage?: string;
}

@Component({
  selector: 'app-driver',
  imports: [CommonModule, FormsModule, NavigationDropdownComponent, DriverDetailComponent],
  templateUrl: './driver.html',
  styleUrl: './driver.css'
})
export class Driver implements OnInit {
  drivers: DriverInfo[] = [];
  filteredDrivers: DriverInfo[] = [];
  showAddModal: boolean = false;
  showEditModal: boolean = false;
  showDeleteModal: boolean = false;
  showDriverDetail: boolean = false;
  selectedDriver: DriverInfo | null = null;
  searchTerm: string = '';
  filterStatus: string = 'all';
  sortBy: string = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';

  constructor(private router: Router) {}

  newDriver: DriverInfo = {
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    licenseNumber: '',
    licenseExpiryDate: '',
    isActive: true,
    rating: 0,
    totalTrips: 0,
    joinDate: new Date().toISOString().split('T')[0]
  };

  ngOnInit(): void {
    this.loadMockData();
    this.filterDrivers();
  }

  loadMockData(): void {
    this.drivers = [
      {
        id: 1,
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@email.com',
        phoneNumber: '1234567890',
        licenseNumber: 'DL123456789',
        licenseExpiryDate: '2025-12-31',
        isActive: true,
        rating: 4.8,
        totalTrips: 1250,
        joinDate: '2023-01-15',
        address: '123 Main St, Mumbai, Maharashtra',
        emergencyContact: '9876543210',
        vehicleAssigned: 'KA-01-AB-1234',
        totalEarnings: 125000,
        lastTripDate: '2024-01-15',
        averageRating: 4.8,
        completedTrips: 1200,
        cancelledTrips: 50
      },
      {
        id: 2,
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah.johnson@email.com',
        phoneNumber: '2345678901',
        licenseNumber: 'DL234567890',
        licenseExpiryDate: '2024-08-15',
        isActive: true,
        rating: 4.6,
        totalTrips: 980,
        joinDate: '2023-03-22',
        address: '456 Park Ave, Delhi, Delhi',
        emergencyContact: '8765432109',
        vehicleAssigned: 'DL-02-CD-5678',
        totalEarnings: 98000,
        lastTripDate: '2024-01-14',
        averageRating: 4.6,
        completedTrips: 950,
        cancelledTrips: 30
      },
      {
        id: 3,
        firstName: 'Mike',
        lastName: 'Wilson',
        email: 'mike.wilson@email.com',
        phoneNumber: '3456789012',
        licenseNumber: 'DL345678901',
        licenseExpiryDate: '2024-06-30',
        isActive: false,
        rating: 4.2,
        totalTrips: 750,
        joinDate: '2023-05-10',
        address: '789 Oak St, Bangalore, Karnataka',
        emergencyContact: '7654321098',
        vehicleAssigned: 'KA-03-EF-9012',
        totalEarnings: 75000,
        lastTripDate: '2024-01-10',
        averageRating: 4.2,
        completedTrips: 700,
        cancelledTrips: 50
      },
      {
        id: 4,
        firstName: 'Emily',
        lastName: 'Davis',
        email: 'emily.davis@email.com',
        phoneNumber: '4567890123',
        licenseNumber: 'DL456789012',
        licenseExpiryDate: '2025-03-20',
        isActive: true,
        rating: 4.9,
        totalTrips: 2100,
        joinDate: '2022-11-08',
        address: '321 Pine St, Chennai, Tamil Nadu',
        emergencyContact: '6543210987',
        vehicleAssigned: 'TN-04-GH-3456',
        totalEarnings: 210000,
        lastTripDate: '2024-01-16',
        averageRating: 4.9,
        completedTrips: 2050,
        cancelledTrips: 50
      },
      {
        id: 5,
        firstName: 'David',
        lastName: 'Brown',
        email: 'david.brown@email.com',
        phoneNumber: '5678901234',
        licenseNumber: 'DL567890123',
        licenseExpiryDate: '2024-11-12',
        isActive: true,
        rating: 4.4,
        totalTrips: 1650,
        joinDate: '2023-02-14',
        address: '654 Elm St, Hyderabad, Telangana',
        emergencyContact: '5432109876',
        vehicleAssigned: 'TS-05-IJ-7890',
        totalEarnings: 165000,
        lastTripDate: '2024-01-13',
        averageRating: 4.4,
        completedTrips: 1600,
        cancelledTrips: 50
      }
    ];
  }

  filterDrivers(): void {
    let filtered = [...this.drivers];

    // Filter by search term
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(driver => 
        driver.firstName.toLowerCase().includes(term) ||
        driver.lastName.toLowerCase().includes(term) ||
        driver.email.toLowerCase().includes(term) ||
        driver.phoneNumber.includes(term) ||
        driver.licenseNumber.toLowerCase().includes(term)
      );
    }

    // Filter by status
    if (this.filterStatus !== 'all') {
      const isActive = this.filterStatus === 'active';
      filtered = filtered.filter(driver => driver.isActive === isActive);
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
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'trips':
          aValue = a.totalTrips;
          bValue = b.totalTrips;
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

    this.filteredDrivers = filtered;
  }

  onSearchChange(): void {
    this.filterDrivers();
  }

  onFilterChange(): void {
    this.filterDrivers();
  }

  onSortChange(): void {
    this.filterDrivers();
  }

  toggleSortOrder(): void {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.filterDrivers();
  }

  openAddModal(): void {
    this.newDriver = {
      id: 0,
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      licenseNumber: '',
      licenseExpiryDate: '',
      isActive: true,
      rating: 0,
      totalTrips: 0,
      joinDate: new Date().toISOString().split('T')[0]
    };
    this.showAddModal = true;
  }

  openEditModal(driver: DriverInfo): void {
    this.selectedDriver = { ...driver };
    this.showEditModal = true;
  }

  openDeleteModal(driver: DriverInfo): void {
    this.selectedDriver = driver;
    this.showDeleteModal = true;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.showDeleteModal = false;
    this.showDriverDetail = false;
    this.selectedDriver = null;
  }

  openDriverDetail(driver: DriverInfo): void {
    this.selectedDriver = driver;
    this.showDriverDetail = true;
  }

  addDriver(): void {
    if (this.newDriver.firstName && this.newDriver.lastName && this.newDriver.email) {
      this.newDriver.id = Math.max(...this.drivers.map(d => d.id)) + 1;
      this.drivers.push({ ...this.newDriver });
      this.filterDrivers();
      this.closeModals();
    }
  }

  updateDriver(): void {
    if (this.selectedDriver) {
      const index = this.drivers.findIndex(d => d.id === this.selectedDriver!.id);
      if (index !== -1) {
        this.drivers[index] = { ...this.selectedDriver };
        this.filterDrivers();
        this.closeModals();
      }
    }
  }

  deleteDriver(): void {
    if (this.selectedDriver) {
      this.drivers = this.drivers.filter(d => d.id !== this.selectedDriver!.id);
      this.filterDrivers();
      this.closeModals();
    }
  }

  toggleDriverStatus(driver: DriverInfo): void {
    driver.isActive = !driver.isActive;
    this.filterDrivers();
  }

  getStatusBadgeClass(isActive: boolean): string {
    return isActive ? 'status-active' : 'status-inactive';
  }

  getStatusText(isActive: boolean): string {
    return isActive ? 'Active' : 'Inactive';
  }

  getRatingStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '☆';
    return stars;
  }

  getActiveDriversCount(): number {
    return this.drivers.filter(d => d.isActive).length;
  }

  getAverageRating(): string {
    if (this.drivers.length === 0) return '0.0';
    const totalRating = this.drivers.reduce((sum, d) => sum + d.rating, 0);
    return (totalRating / this.drivers.length).toFixed(1);
  }

  getTotalTrips(): number {
    return this.drivers.reduce((sum, d) => sum + d.totalTrips, 0);
  }

  onAddButtonClick(): void {
    this.openAddModal();
  }
}
