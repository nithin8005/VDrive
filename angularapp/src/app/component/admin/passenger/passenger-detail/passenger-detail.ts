import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface PassengerDetailInfo {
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
  averageSpending?: number;
  lastTripDate?: string;
  completedTrips?: number;
  cancelledTrips?: number;
  profileImage?: string;
}

@Component({
  selector: 'app-passenger-detail',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="passenger-detail-overlay" (click)="closeDetail()">
      <div class="passenger-detail-modal" (click)="$event.stopPropagation()">
        <!-- Header -->
        <div class="detail-header">
          <div class="passenger-profile">
            <div class="profile-avatar">
              <i class="fas fa-user"></i>
            </div>
            <div class="profile-info">
              <h2>{{ passenger?.firstName }} {{ passenger?.lastName }}</h2>
              <p class="passenger-id">Passenger ID: #{{ passenger?.id }}</p>
              <div class="status-badge" [class]="passenger?.isActive ? 'active' : 'inactive'">
                {{ passenger?.isActive ? 'Active' : 'Inactive' }}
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
                <i class="fas fa-car"></i>
              </div>
              <div class="stat-info">
                <h3>{{ passenger?.totalTrips }}</h3>
                <p>Total Trips</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon spending">
                <i class="fas fa-dollar-sign"></i>
              </div>
              <div class="stat-info">
                <h3>{{ formatCurrency(passenger?.totalSpent || 0) }}</h3>
                <p>Total Spent</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon average">
                <i class="fas fa-chart-line"></i>
              </div>
              <div class="stat-info">
                <h3>{{ formatCurrency(passenger?.averageSpending || 0) }}</h3>
                <p>Average Spending</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon payment">
                <i class="fas fa-credit-card"></i>
              </div>
              <div class="stat-info">
                <h3>{{ passenger?.preferredPaymentMethod || 'N/A' }}</h3>
                <p>Payment Method</p>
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
                  <span>{{ passenger?.firstName }} {{ passenger?.lastName }}</span>
                </div>
                <div class="info-item">
                  <label>Email:</label>
                  <span>{{ passenger?.email }}</span>
                </div>
                <div class="info-item">
                  <label>Phone:</label>
                  <span>{{ passenger?.phoneNumber }}</span>
                </div>
                <div class="info-item">
                  <label>Date of Birth:</label>
                  <span>{{ passenger?.dateOfBirth | date:'MMM dd, yyyy' }}</span>
                </div>
                <div class="info-item">
                  <label>Age:</label>
                  <span>{{ getAge(passenger?.dateOfBirth) }} years</span>
                </div>
                <div class="info-item">
                  <label>Address:</label>
                  <span>{{ passenger?.address || 'Not provided' }}</span>
                </div>
                <div class="info-item">
                  <label>Emergency Contact:</label>
                  <span>{{ passenger?.emergencyContact || 'Not provided' }}</span>
                </div>
                <div class="info-item">
                  <label>Join Date:</label>
                  <span>{{ passenger?.joinDate | date:'MMM dd, yyyy' }}</span>
                </div>
              </div>
            </div>

            <!-- Trip Statistics -->
            <div class="info-section">
              <h3><i class="fas fa-route"></i> Trip Statistics</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Total Trips:</label>
                  <span>{{ passenger?.totalTrips || 0 }}</span>
                </div>
                <div class="info-item">
                  <label>Completed Trips:</label>
                  <span>{{ passenger?.completedTrips || 0 }}</span>
                </div>
                <div class="info-item">
                  <label>Cancelled Trips:</label>
                  <span>{{ passenger?.cancelledTrips || 0 }}</span>
                </div>
                <div class="info-item">
                  <label>Success Rate:</label>
                  <span>{{ getSuccessRate() }}%</span>
                </div>
                <div class="info-item">
                  <label>Last Trip:</label>
                  <span>{{ passenger?.lastTripDate ? (passenger?.lastTripDate | date:'MMM dd, yyyy') : 'No trips yet' }}</span>
                </div>
              </div>
            </div>

            <!-- Financial Information -->
            <div class="info-section">
              <h3><i class="fas fa-wallet"></i> Financial Information</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Total Spent:</label>
                  <span>{{ formatCurrency(passenger?.totalSpent || 0) }}</span>
                </div>
                <div class="info-item">
                  <label>Average per Trip:</label>
                  <span>{{ formatCurrency(passenger?.averageSpending || 0) }}</span>
                </div>
                <div class="info-item">
                  <label>Preferred Payment:</label>
                  <span>{{ passenger?.preferredPaymentMethod || 'Not set' }}</span>
                </div>
                <div class="info-item">
                  <label>Customer Since:</label>
                  <span>{{ getCustomerDuration() }}</span>
                </div>
              </div>
            </div>

            <!-- Account Status -->
            <div class="info-section">
              <h3><i class="fas fa-shield-alt"></i> Account Status</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Account Status:</label>
                  <span [class]="passenger?.isActive ? 'active' : 'inactive'">
                    {{ passenger?.isActive ? 'Active' : 'Inactive' }}
                  </span>
                </div>
                <div class="info-item">
                  <label>Member Since:</label>
                  <span>{{ passenger?.joinDate | date:'MMM dd, yyyy' }}</span>
                </div>
                <div class="info-item">
                  <label>Account Type:</label>
                  <span>{{ getAccountType() }}</span>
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
                    <p><strong>{{ trip.driverName }}</strong></p>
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
          <button class="btn-primary" (click)="editPassenger()">Edit Passenger</button>
          <button class="btn-warning" (click)="toggleStatus()">
            {{ passenger?.isActive ? 'Deactivate' : 'Activate' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrl: './passenger-detail.css'
})
export class PassengerDetailComponent {
  @Input() passenger: PassengerDetailInfo | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() edit = new EventEmitter<PassengerDetailInfo>();
  @Output() statusToggle = new EventEmitter<PassengerDetailInfo>();

  recentTrips = [
    { id: 'T001', driverName: 'John Smith', date: '2024-01-15', status: 'Completed', amount: 450 },
    { id: 'T002', driverName: 'Sarah Johnson', date: '2024-01-14', status: 'Completed', amount: 320 },
    { id: 'T003', driverName: 'Mike Wilson', date: '2024-01-13', status: 'Cancelled', amount: 0 },
    { id: 'T004', driverName: 'Emily Davis', date: '2024-01-12', status: 'Completed', amount: 280 },
    { id: 'T005', driverName: 'David Brown', date: '2024-01-11', status: 'Completed', amount: 520 }
  ];

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  }

  getAge(dateOfBirth: string | undefined): number {
    if (!dateOfBirth) return 0;
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  getSuccessRate(): number {
    if (!this.passenger) return 0;
    const total = (this.passenger.completedTrips || 0) + (this.passenger.cancelledTrips || 0);
    if (total === 0) return 0;
    return Math.round(((this.passenger.completedTrips || 0) / total) * 100);
  }

  getCustomerDuration(): string {
    if (!this.passenger?.joinDate) return 'Unknown';
    const joinDate = new Date(this.passenger.joinDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - joinDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);
    
    if (years > 0) {
      return `${years} year${years > 1 ? 's' : ''} ${months} month${months > 1 ? 's' : ''}`;
    } else {
      return `${months} month${months > 1 ? 's' : ''}`;
    }
  }

  getAccountType(): string {
    if (!this.passenger) return 'Standard';
    const totalSpent = this.passenger.totalSpent || 0;
    if (totalSpent > 100000) return 'Premium';
    if (totalSpent > 50000) return 'Gold';
    if (totalSpent > 20000) return 'Silver';
    return 'Standard';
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

  editPassenger(): void {
    if (this.passenger) {
      this.edit.emit(this.passenger);
    }
  }

  toggleStatus(): void {
    if (this.passenger) {
      this.statusToggle.emit(this.passenger);
    }
  }
}
