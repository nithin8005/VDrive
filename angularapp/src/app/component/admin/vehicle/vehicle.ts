import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationDropdownComponent } from '../../shared/navigation-dropdown/navigation-dropdown';
import { VehicleDetailComponent } from './vehicle-detail/vehicle-detail';

interface VehicleInfo {
  id: number;
  vehicleId: string;
  make: string;
  model: string;
  year: number;
  color: string;
  licensePlate: string;
  vehicleType: string;
  capacity: number;
  fuelType: string;
  mileage: number;
  isActive: boolean;
  registrationDate: string;
  insuranceExpiry: string;
  lastServiceDate: string;
  nextServiceDate: string;
  driverId?: number;
  driverName?: string;
  status: 'available' | 'in_use' | 'maintenance' | 'offline';
  location?: string;
  notes?: string;
}

@Component({
  selector: 'app-vehicle',
  imports: [CommonModule, FormsModule, NavigationDropdownComponent, VehicleDetailComponent],
  templateUrl: './vehicle.html',
  styleUrl: './vehicle.css'
})
export class Vehicle implements OnInit {
  vehicles: VehicleInfo[] = [];
  filteredVehicles: VehicleInfo[] = [];
  showAddModal: boolean = false;
  showEditModal: boolean = false;
  showDeleteModal: boolean = false;
  showVehicleDetail: boolean = false;
  selectedVehicle: VehicleInfo | null = null;
  searchTerm: string = '';
  filterStatus: string = 'all';
  filterType: string = 'all';
  sortBy: string = 'make';
  sortOrder: 'asc' | 'desc' = 'asc';

  constructor(private router: Router) {}

  newVehicle: VehicleInfo = {
    id: 0,
    vehicleId: '',
    make: '',
    model: '',
    year: new Date().getFullYear(),
    color: '',
    licensePlate: '',
    vehicleType: 'Sedan',
    capacity: 4,
    fuelType: 'Petrol',
    mileage: 0,
    isActive: true,
    registrationDate: new Date().toISOString().split('T')[0],
    insuranceExpiry: '',
    lastServiceDate: '',
    nextServiceDate: '',
    driverId: 0,
    driverName: '',
    status: 'available',
    location: '',
    notes: ''
  };

  ngOnInit(): void {
    this.loadMockData();
    this.filterVehicles();
  }

  loadMockData(): void {
    this.vehicles = [
      {
        id: 1,
        vehicleId: 'VH-001',
        make: 'Toyota',
        model: 'Camry',
        year: 2022,
        color: 'White',
        licensePlate: 'KA-01-AB-1234',
        vehicleType: 'Sedan',
        capacity: 4,
        fuelType: 'Petrol',
        mileage: 25000,
        isActive: true,
        registrationDate: '2022-01-15',
        insuranceExpiry: '2024-01-15',
        lastServiceDate: '2023-12-01',
        nextServiceDate: '2024-03-01',
        driverId: 1,
        driverName: 'Rajesh Kumar',
        status: 'available',
        location: 'Bangalore',
        notes: 'Well maintained vehicle'
      },
      {
        id: 2,
        vehicleId: 'VH-002',
        make: 'Honda',
        model: 'City',
        year: 2021,
        color: 'Silver',
        licensePlate: 'KA-02-CD-5678',
        vehicleType: 'Sedan',
        capacity: 4,
        fuelType: 'Petrol',
        mileage: 32000,
        isActive: true,
        registrationDate: '2021-06-20',
        insuranceExpiry: '2024-06-20',
        lastServiceDate: '2023-11-15',
        nextServiceDate: '2024-02-15',
        driverId: 2,
        driverName: 'Suresh Patel',
        status: 'in_use',
        location: 'Mumbai',
        notes: 'Currently on trip'
      },
      {
        id: 3,
        vehicleId: 'VH-003',
        make: 'Maruti',
        model: 'Swift',
        year: 2023,
        color: 'Red',
        licensePlate: 'KA-03-EF-9012',
        vehicleType: 'Hatchback',
        capacity: 4,
        fuelType: 'Petrol',
        mileage: 15000,
        isActive: true,
        registrationDate: '2023-03-10',
        insuranceExpiry: '2025-03-10',
        lastServiceDate: '2023-10-01',
        nextServiceDate: '2024-01-01',
        driverId: 3,
        driverName: 'Amit Singh',
        status: 'maintenance',
        location: 'Delhi',
        notes: 'Under maintenance - brake service'
      },
      {
        id: 4,
        vehicleId: 'VH-004',
        make: 'Hyundai',
        model: 'Creta',
        year: 2022,
        color: 'Black',
        licensePlate: 'KA-04-GH-3456',
        vehicleType: 'SUV',
        capacity: 5,
        fuelType: 'Diesel',
        mileage: 28000,
        isActive: true,
        registrationDate: '2022-08-05',
        insuranceExpiry: '2024-08-05',
        lastServiceDate: '2023-12-10',
        nextServiceDate: '2024-03-10',
        driverId: 4,
        driverName: 'Vikram Sharma',
        status: 'available',
        location: 'Chennai',
        notes: 'Premium SUV for long trips'
      },
      {
        id: 5,
        vehicleId: 'VH-005',
        make: 'Tata',
        model: 'Nexon',
        year: 2023,
        color: 'Blue',
        licensePlate: 'KA-05-IJ-7890',
        vehicleType: 'SUV',
        capacity: 5,
        fuelType: 'Electric',
        mileage: 12000,
        isActive: false,
        registrationDate: '2023-05-12',
        insuranceExpiry: '2025-05-12',
        lastServiceDate: '2023-11-20',
        nextServiceDate: '2024-02-20',
        driverId: 0,
        driverName: '',
        status: 'offline',
        location: 'Pune',
        notes: 'Electric vehicle - currently offline'
      }
    ];
  }

  filterVehicles(): void {
    let filtered = [...this.vehicles];

    // Filter by search term
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(vehicle => 
        vehicle.vehicleId.toLowerCase().includes(term) ||
        vehicle.make.toLowerCase().includes(term) ||
        vehicle.model.toLowerCase().includes(term) ||
        vehicle.licensePlate.toLowerCase().includes(term) ||
        (vehicle.driverName && vehicle.driverName.toLowerCase().includes(term)) ||
        (vehicle.location && vehicle.location.toLowerCase().includes(term))
      );
    }

    // Filter by status
    if (this.filterStatus !== 'all') {
      filtered = filtered.filter(vehicle => vehicle.status === this.filterStatus);
    }

    // Filter by vehicle type
    if (this.filterType !== 'all') {
      filtered = filtered.filter(vehicle => vehicle.vehicleType === this.filterType);
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (this.sortBy) {
        case 'make':
          aValue = a.make;
          bValue = b.make;
          break;
        case 'model':
          aValue = a.model;
          bValue = b.model;
          break;
        case 'year':
          aValue = a.year;
          bValue = b.year;
          break;
        case 'mileage':
          aValue = a.mileage;
          bValue = b.mileage;
          break;
        case 'status':
          aValue = a.status;
          bValue = b.status;
          break;
        case 'driver':
          aValue = a.driverName;
          bValue = b.driverName;
          break;
        default:
          aValue = a.make;
          bValue = b.make;
      }

      if (aValue < bValue) return this.sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return this.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    this.filteredVehicles = filtered;
  }

  onSearchChange(): void {
    this.filterVehicles();
  }

  onFilterChange(): void {
    this.filterVehicles();
  }

  onSortChange(): void {
    this.filterVehicles();
  }

  toggleSortOrder(): void {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.filterVehicles();
  }

  openAddModal(): void {
    this.newVehicle = {
      id: 0,
      vehicleId: this.generateVehicleId(),
      make: '',
      model: '',
      year: new Date().getFullYear(),
      color: '',
      licensePlate: '',
      vehicleType: 'Sedan',
      capacity: 4,
      fuelType: 'Petrol',
      mileage: 0,
      isActive: true,
      registrationDate: new Date().toISOString().split('T')[0],
      insuranceExpiry: '',
      lastServiceDate: '',
      nextServiceDate: '',
      driverId: 0,
      driverName: '',
      status: 'available',
      location: '',
      notes: ''
    };
    this.showAddModal = true;
  }

  openEditModal(vehicle: VehicleInfo): void {
    this.selectedVehicle = { ...vehicle };
    this.showEditModal = true;
  }

  openDeleteModal(vehicle: VehicleInfo): void {
    this.selectedVehicle = vehicle;
    this.showDeleteModal = true;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.showDeleteModal = false;
    this.showVehicleDetail = false;
    this.selectedVehicle = null;
  }

  openVehicleDetail(vehicle: VehicleInfo): void {
    this.selectedVehicle = vehicle;
    this.showVehicleDetail = true;
  }

  addVehicle(): void {
    if (this.newVehicle.make && this.newVehicle.model && this.newVehicle.licensePlate) {
      this.newVehicle.id = Math.max(...this.vehicles.map(v => v.id)) + 1;
      this.vehicles.push({ ...this.newVehicle });
      this.filterVehicles();
      this.closeModals();
    }
  }

  updateVehicle(): void {
    if (this.selectedVehicle) {
      const index = this.vehicles.findIndex(v => v.id === this.selectedVehicle!.id);
      if (index !== -1) {
        this.vehicles[index] = { ...this.selectedVehicle };
        this.filterVehicles();
        this.closeModals();
      }
    }
  }

  deleteVehicle(): void {
    if (this.selectedVehicle) {
      this.vehicles = this.vehicles.filter(v => v.id !== this.selectedVehicle!.id);
      this.filterVehicles();
      this.closeModals();
    }
  }

  toggleVehicleStatus(vehicle: VehicleInfo): void {
    vehicle.isActive = !vehicle.isActive;
    this.filterVehicles();
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'available': return 'status-available';
      case 'in_use': return 'status-in-use';
      case 'maintenance': return 'status-maintenance';
      case 'offline': return 'status-offline';
      default: return 'status-available';
    }
  }

  getStatusText(status: string): string {
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  getTypeBadgeClass(type: string): string {
    switch (type) {
      case 'Sedan': return 'type-sedan';
      case 'SUV': return 'type-suv';
      case 'Hatchback': return 'type-hatchback';
      case 'Luxury': return 'type-luxury';
      default: return 'type-default';
    }
  }

  getFuelBadgeClass(fuel: string): string {
    switch (fuel) {
      case 'Petrol': return 'fuel-petrol';
      case 'Diesel': return 'fuel-diesel';
      case 'Electric': return 'fuel-electric';
      case 'Hybrid': return 'fuel-hybrid';
      default: return 'fuel-default';
    }
  }

  generateVehicleId(): string {
    const timestamp = Date.now();
    return `VH-${timestamp.toString().slice(-3)}`;
  }

  getTotalVehicles(): number {
    return this.vehicles.length;
  }

  getActiveVehicles(): number {
    return this.vehicles.filter(v => v.isActive).length;
  }

  getAvailableVehicles(): number {
    return this.vehicles.filter(v => v.status === 'available').length;
  }

  getInUseVehicles(): number {
    return this.vehicles.filter(v => v.status === 'in_use').length;
  }

  getMaintenanceVehicles(): number {
    return this.vehicles.filter(v => v.status === 'maintenance').length;
  }

  getAverageMileage(): number {
    if (this.vehicles.length === 0) return 0;
    const total = this.vehicles.reduce((sum, v) => sum + v.mileage, 0);
    return Math.round(total / this.vehicles.length);
  }

  isInsuranceExpired(expiryDate: string): boolean {
    if (!expiryDate) return false;
    return new Date(expiryDate) < new Date();
  }

  onAddButtonClick(): void {
    this.openAddModal();
  }
}