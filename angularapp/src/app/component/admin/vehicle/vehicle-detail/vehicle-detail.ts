import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface VehicleDetailInfo {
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
  totalTrips?: number;
  totalEarnings?: number;
  averageRating?: number;
  lastTripDate?: string;
  maintenanceCost?: number;
  fuelEfficiency?: number;
}

@Component({
  selector: 'app-vehicle-detail',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="vehicle-detail-overlay" (click)="closeDetail()">
      <div class="vehicle-detail-modal" (click)="$event.stopPropagation()">
        <!-- Header -->
        <div class="detail-header">
          <div class="vehicle-profile">
            <div class="profile-avatar">
              <i class="fas fa-car"></i>
            </div>
            <div class="profile-info">
              <h2>{{ vehicle?.make }} {{ vehicle?.model }} ({{ vehicle?.year }})</h2>
              <p class="vehicle-id">Vehicle ID: {{ vehicle?.vehicleId }}</p>
              <div class="status-badge" [class]="getStatusClass(vehicle?.status)">
                {{ getStatusText(vehicle?.status) }}
              </div>
            </div>
          </div>
          <button class="close-btn" (click)="closeDetail()">
            <i class="fas fa-times"></i>
          </button>
        </div>

        <!-- Content -->
        <div class="detail-content">
          <!-- Stats Cards -->
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-icon trips">
                <i class="fas fa-route"></i>
              </div>
              <div class="stat-info">
                <h3>{{ vehicle?.totalTrips || 0 }}</h3>
                <p>Total Trips</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon earnings">
                <i class="fas fa-dollar-sign"></i>
              </div>
              <div class="stat-info">
                <h3>{{ formatCurrency(vehicle?.totalEarnings || 0) }}</h3>
                <p>Total Earnings</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon mileage">
                <i class="fas fa-tachometer-alt"></i>
              </div>
              <div class="stat-info">
                <h3>{{ formatMileage(vehicle?.mileage || 0) }}</h3>
                <p>Mileage</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon rating">
                <i class="fas fa-star"></i>
              </div>
              <div class="stat-info">
                <h3>{{ vehicle?.averageRating || 0 }}</h3>
                <p>Average Rating</p>
              </div>
            </div>
          </div>

          <!-- Detailed Information -->
          <div class="info-grid">
            <!-- Vehicle Information -->
            <div class="info-section">
              <h3><i class="fas fa-car"></i> Vehicle Information</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Make & Model:</label>
                  <span>{{ vehicle?.make }} {{ vehicle?.model }}</span>
                </div>
                <div class="info-item">
                  <label>Year:</label>
                  <span>{{ vehicle?.year }}</span>
                </div>
                <div class="info-item">
                  <label>Color:</label>
                  <span>{{ vehicle?.color }}</span>
                </div>
                <div class="info-item">
                  <label>License Plate:</label>
                  <span>{{ vehicle?.licensePlate }}</span>
                </div>
                <div class="info-item">
                  <label>Vehicle Type:</label>
                  <span>{{ vehicle?.vehicleType }}</span>
                </div>
                <div class="info-item">
                  <label>Capacity:</label>
                  <span>{{ vehicle?.capacity }} passengers</span>
                </div>
                <div class="info-item">
                  <label>Fuel Type:</label>
                  <span>{{ vehicle?.fuelType }}</span>
                </div>
                <div class="info-item">
                  <label>Registration Date:</label>
                  <span>{{ vehicle?.registrationDate | date:'MMM dd, yyyy' }}</span>
                </div>
              </div>
            </div>

            <!-- Driver Assignment -->
            <div class="info-section">
              <h3><i class="fas fa-user-tie"></i> Driver Assignment</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Assigned Driver:</label>
                  <span>{{ vehicle?.driverName || 'No driver assigned' }}</span>
                </div>
                <div class="info-item">
                  <label>Driver ID:</label>
                  <span>{{ vehicle?.driverId || 'N/A' }}</span>
                </div>
                <div class="info-item">
                  <label>Current Location:</label>
                  <span>{{ vehicle?.location || 'Unknown' }}</span>
                </div>
                <div class="info-item">
                  <label>Status:</label>
                  <span [class]="getStatusClass(vehicle?.status)">
                    {{ getStatusText(vehicle?.status) }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Maintenance Information -->
            <div class="info-section">
              <h3><i class="fas fa-wrench"></i> Maintenance Information</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Last Service:</label>
                  <span>{{ vehicle?.lastServiceDate | date:'MMM dd, yyyy' }}</span>
                </div>
                <div class="info-item">
                  <label>Next Service:</label>
                  <span [class]="isServiceDue() ? 'warning' : ''">
                    {{ vehicle?.nextServiceDate | date:'MMM dd, yyyy' }}
                  </span>
                </div>
                <div class="info-item">
                  <label>Service Status:</label>
                  <span [class]="isServiceDue() ? 'warning' : 'success'">
                    {{ isServiceDue() ? 'Service Due' : 'Up to Date' }}
                  </span>
                </div>
                <div class="info-item">
                  <label>Maintenance Cost:</label>
                  <span>{{ formatCurrency(vehicle?.maintenanceCost || 0) }}</span>
                </div>
                <div class="info-item">
                  <label>Fuel Efficiency:</label>
                  <span>{{ vehicle?.fuelEfficiency || 0 }} km/l</span>
                </div>
              </div>
            </div>

            <!-- Insurance Information -->
            <div class="info-section">
              <h3><i class="fas fa-shield-alt"></i> Insurance Information</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Insurance Expiry:</label>
                  <span [class]="isInsuranceExpired() ? 'expired' : ''">
                    {{ vehicle?.insuranceExpiry | date:'MMM dd, yyyy' }}
                  </span>
                </div>
                <div class="info-item">
                  <label>Insurance Status:</label>
                  <span [class]="isInsuranceExpired() ? 'expired' : 'valid'">
                    {{ isInsuranceExpired() ? 'Expired' : 'Valid' }}
                  </span>
                </div>
                <div class="info-item">
                  <label>Days Until Expiry:</label>
                  <span>{{ getDaysUntilInsuranceExpiry() }} days</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Performance Metrics -->
          <div class="performance-section">
            <h3><i class="fas fa-chart-line"></i> Performance Metrics</h3>
            <div class="metrics-grid">
              <div class="metric-card">
                <div class="metric-icon">
                  <i class="fas fa-route"></i>
                </div>
                <div class="metric-info">
                  <h4>{{ vehicle?.totalTrips || 0 }}</h4>
                  <p>Total Trips</p>
                </div>
              </div>
              <div class="metric-card">
                <div class="metric-icon">
                  <i class="fas fa-dollar-sign"></i>
                </div>
                <div class="metric-info">
                  <h4>{{ formatCurrency(vehicle?.totalEarnings || 0) }}</h4>
                  <p>Total Earnings</p>
                </div>
              </div>
              <div class="metric-card">
                <div class="metric-icon">
                  <i class="fas fa-star"></i>
                </div>
                <div class="metric-info">
                  <h4>{{ vehicle?.averageRating || 0 }}</h4>
                  <p>Average Rating</p>
                </div>
              </div>
              <div class="metric-card">
                <div class="metric-icon">
                  <i class="fas fa-calendar"></i>
                </div>
                <div class="metric-info">
                  <h4>{{ vehicle?.lastTripDate ? (vehicle?.lastTripDate | date:'MMM dd') : 'N/A' }}</h4>
                  <p>Last Trip</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Recent Trips -->
          <div class="recent-trips">
            <h3><i class="fas fa-history"></i> Recent Trips</h3>
            <div class="trips-list">
              <div *ngFor="let trip of recentTrips" class="trip-item">
                <div class="trip-info">
                  <div class="trip-id">{{ trip.id }}</div>
                  <div class="trip-details">
                    <p><strong>{{ trip.passengerName }}</strong></p>
                    <span class="trip-date">{{ trip.date }}</span>
                  </div>
                </div>
                <div class="trip-status">
                  <span class="status-badge" [class]="getTripStatusClass(trip.status)">{{ trip.status }}</span>
                  <div class="trip-amount">{{ formatCurrency(trip.amount) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="detail-actions">
          <button class="btn-secondary" (click)="closeDetail()">Close</button>
          <button class="btn-primary" (click)="editVehicle()">Edit Vehicle</button>
          <button class="btn-warning" (click)="toggleStatus()">
            {{ vehicle?.isActive ? 'Deactivate' : 'Activate' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrl: './vehicle-detail.css'
})
export class VehicleDetailComponent {
  @Input() vehicle: VehicleDetailInfo | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() edit = new EventEmitter<VehicleDetailInfo>();
  @Output() statusToggle = new EventEmitter<VehicleDetailInfo>();

  recentTrips = [
    { id: 'T001', passengerName: 'Alice Johnson', date: '2024-01-15', status: 'Completed', amount: 450 },
    { id: 'T002', passengerName: 'Bob Smith', date: '2024-01-14', status: 'Completed', amount: 320 },
    { id: 'T003', passengerName: 'Carol Williams', date: '2024-01-13', status: 'Cancelled', amount: 0 },
    { id: 'T004', passengerName: 'David Brown', date: '2024-01-12', status: 'Completed', amount: 280 },
    { id: 'T005', passengerName: 'Emma Davis', date: '2024-01-11', status: 'Completed', amount: 520 }
  ];

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  }

  formatMileage(mileage: number): string {
    return new Intl.NumberFormat('en-IN').format(mileage) + ' km';
  }

  getStatusClass(status: string | undefined): string {
    switch (status) {
      case 'available': return 'available';
      case 'in_use': return 'in-use';
      case 'maintenance': return 'maintenance';
      case 'offline': return 'offline';
      default: return 'unknown';
    }
  }

  getStatusText(status: string | undefined): string {
    switch (status) {
      case 'available': return 'Available';
      case 'in_use': return 'In Use';
      case 'maintenance': return 'Maintenance';
      case 'offline': return 'Offline';
      default: return 'Unknown';
    }
  }

  getTripStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed': return 'completed';
      case 'cancelled': return 'cancelled';
      case 'in progress': return 'progress';
      default: return 'default';
    }
  }

  isServiceDue(): boolean {
    if (!this.vehicle?.nextServiceDate) return false;
    const nextService = new Date(this.vehicle.nextServiceDate);
    const today = new Date();
    return nextService <= today;
  }

  isInsuranceExpired(): boolean {
    if (!this.vehicle?.insuranceExpiry) return false;
    const expiryDate = new Date(this.vehicle.insuranceExpiry);
    const today = new Date();
    return expiryDate < today;
  }

  getDaysUntilInsuranceExpiry(): number {
    if (!this.vehicle?.insuranceExpiry) return 0;
    const expiryDate = new Date(this.vehicle.insuranceExpiry);
    const today = new Date();
    const diffTime = expiryDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  closeDetail(): void {
    this.close.emit();
  }

  editVehicle(): void {
    if (this.vehicle) {
      this.edit.emit(this.vehicle);
    }
  }

  toggleStatus(): void {
    if (this.vehicle) {
      this.statusToggle.emit(this.vehicle);
    }
  }
}
