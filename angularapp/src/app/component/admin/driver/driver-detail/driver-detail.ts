import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface DriverDetailInfo {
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
  selector: 'app-driver-detail',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="driver-detail-overlay" (click)="closeDetail()">
      <div class="driver-detail-modal" (click)="$event.stopPropagation()">
        <!-- Header -->
        <div class="detail-header">
          <div class="driver-profile">
            <div class="profile-avatar">
              <i class="fas fa-user"></i>
            </div>
            <div class="profile-info">
              <h2>{{ driver?.firstName }} {{ driver?.lastName }}</h2>
              <p class="driver-id">Driver ID: #{{ driver?.id }}</p>
              <div class="status-badge" [class]="driver?.isActive ? 'active' : 'inactive'">
                {{ driver?.isActive ? 'Active' : 'Inactive' }}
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
                <h3>{{ driver?.totalTrips }}</h3>
                <p>Total Trips</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon rating">
                <i class="fas fa-star"></i>
              </div>
              <div class="stat-info">
                <h3>{{ driver?.rating }}</h3>
                <p>Average Rating</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon earnings">
                <i class="fas fa-dollar-sign"></i>
              </div>
              <div class="stat-info">
                <h3>{{ formatCurrency(driver?.totalEarnings || 0) }}</h3>
                <p>Total Earnings</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon vehicle">
                <i class="fas fa-car"></i>
              </div>
              <div class="stat-info">
                <h3>{{ driver?.vehicleAssigned || 'N/A' }}</h3>
                <p>Assigned Vehicle</p>
              </div>
            </div>
          </div>

          <!-- Detailed Information -->
          <div class="info-grid">
            <!-- Personal Information -->
            <div class="info-section">
              <h3><i class="fas fa-user"></i> Personal Information</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Full Name:</label>
                  <span>{{ driver?.firstName }} {{ driver?.lastName }}</span>
                </div>
                <div class="info-item">
                  <label>Email:</label>
                  <span>{{ driver?.email }}</span>
                </div>
                <div class="info-item">
                  <label>Phone:</label>
                  <span>{{ driver?.phoneNumber }}</span>
                </div>
                <div class="info-item">
                  <label>Address:</label>
                  <span>{{ driver?.address || 'Not provided' }}</span>
                </div>
                <div class="info-item">
                  <label>Emergency Contact:</label>
                  <span>{{ driver?.emergencyContact || 'Not provided' }}</span>
                </div>
                <div class="info-item">
                  <label>Join Date:</label>
                  <span>{{ driver?.joinDate | date:'MMM dd, yyyy' }}</span>
                </div>
              </div>
            </div>

            <!-- License Information -->
            <div class="info-section">
              <h3><i class="fas fa-id-card"></i> License Information</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>License Number:</label>
                  <span>{{ driver?.licenseNumber }}</span>
                </div>
                <div class="info-item">
                  <label>Expiry Date:</label>
                  <span [class.expired]="isLicenseExpired(driver?.licenseExpiryDate)">
                    {{ driver?.licenseExpiryDate | date:'MMM dd, yyyy' }}
                  </span>
                </div>
                <div class="info-item">
                  <label>Status:</label>
                  <span [class]="isLicenseExpired(driver?.licenseExpiryDate) ? 'expired' : 'valid'">
                    {{ isLicenseExpired(driver?.licenseExpiryDate) ? 'Expired' : 'Valid' }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Performance Metrics -->
            <div class="info-section">
              <h3><i class="fas fa-chart-line"></i> Performance Metrics</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Completed Trips:</label>
                  <span>{{ driver?.completedTrips || 0 }}</span>
                </div>
                <div class="info-item">
                  <label>Cancelled Trips:</label>
                  <span>{{ driver?.cancelledTrips || 0 }}</span>
                </div>
                <div class="info-item">
                  <label>Success Rate:</label>
                  <span>{{ getSuccessRate() }}%</span>
                </div>
                <div class="info-item">
                  <label>Last Trip:</label>
                  <span>{{ driver?.lastTripDate ? (driver?.lastTripDate | date:'MMM dd, yyyy') : 'No trips yet' }}</span>
                </div>
              </div>
            </div>

            <!-- Vehicle Assignment -->
            <div class="info-section">
              <h3><i class="fas fa-car-side"></i> Vehicle Assignment</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Assigned Vehicle:</label>
                  <span>{{ driver?.vehicleAssigned || 'No vehicle assigned' }}</span>
                </div>
                <div class="info-item">
                  <label>Vehicle Status:</label>
                  <span class="available">Available</span>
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
                  <span class="status-badge" [class]="getStatusClass(trip.status)">{{ trip.status }}</span>
                  <div class="trip-amount">{{ formatCurrency(trip.amount) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="detail-actions">
          <button class="btn-secondary" (click)="closeDetail()">Close</button>
          <button class="btn-primary" (click)="editDriver()">Edit Driver</button>
          <button class="btn-warning" (click)="toggleStatus()">
            {{ driver?.isActive ? 'Deactivate' : 'Activate' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrl: './driver-detail.css'
})
export class DriverDetailComponent {
  @Input() driver: DriverDetailInfo | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() edit = new EventEmitter<DriverDetailInfo>();
  @Output() statusToggle = new EventEmitter<DriverDetailInfo>();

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

  isLicenseExpired(expiryDate: string | undefined): boolean {
    if (!expiryDate) return false;
    return new Date(expiryDate) < new Date();
  }

  getSuccessRate(): number {
    if (!this.driver) return 0;
    const total = (this.driver.completedTrips || 0) + (this.driver.cancelledTrips || 0);
    if (total === 0) return 0;
    return Math.round(((this.driver.completedTrips || 0) / total) * 100);
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed': return 'completed';
      case 'cancelled': return 'cancelled';
      case 'in progress': return 'progress';
      default: return 'default';
    }
  }

  closeDetail(): void {
    this.close.emit();
  }

  editDriver(): void {
    if (this.driver) {
      this.edit.emit(this.driver);
    }
  }

  toggleStatus(): void {
    if (this.driver) {
      this.statusToggle.emit(this.driver);
    }
  }
}
