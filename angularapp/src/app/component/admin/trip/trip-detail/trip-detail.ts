import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface TripDetailInfo {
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
  estimatedDuration?: number;
  actualDistance?: number;
  baseFare?: number;
  distanceFare?: number;
  timeFare?: number;
  surgeMultiplier?: number;
  discount?: number;
  totalFare?: number;
  paymentMethod?: string;
  cancellationReason?: string;
  cancelledBy?: string;
  cancellationTime?: string;
}

@Component({
  selector: 'app-trip-detail',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="trip-detail-overlay" (click)="closeDetail()">
      <div class="trip-detail-modal" (click)="$event.stopPropagation()">
        <!-- Header -->
        <div class="detail-header">
          <div class="trip-profile">
            <div class="profile-avatar">
              <i class="fas fa-route"></i>
            </div>
            <div class="profile-info">
              <h2>Trip #{{ trip?.tripId }}</h2>
              <p class="trip-route">{{ trip?.pickupLocation }} → {{ trip?.dropoffLocation }}</p>
              <div class="status-badge" [class]="getStatusClass(trip?.status)">
                {{ getStatusText(trip?.status) }}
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
              <div class="stat-icon distance">
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <div class="stat-info">
                <h3>{{ formatDistance(trip?.distance || 0) }}</h3>
                <p>Distance</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon duration">
                <i class="fas fa-clock"></i>
              </div>
              <div class="stat-info">
                <h3>{{ formatDuration(trip?.duration || 0) }}</h3>
                <p>Duration</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon fare">
                <i class="fas fa-dollar-sign"></i>
              </div>
              <div class="stat-info">
                <h3>{{ formatCurrency(trip?.fare || 0) }}</h3>
                <p>Total Fare</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon rating">
                <i class="fas fa-star"></i>
              </div>
              <div class="stat-info">
                <h3>{{ trip?.rating || 'N/A' }}</h3>
                <p>Rating</p>
              </div>
            </div>
          </div>

          <!-- Detailed Information -->
          <div class="info-grid">
            <!-- Trip Information -->
            <div class="info-section">
              <h3><i class="fas fa-route"></i> Trip Information</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Trip ID:</label>
                  <span>{{ trip?.tripId }}</span>
                </div>
                <div class="info-item">
                  <label>Trip Type:</label>
                  <span class="trip-type-badge" [class]="getTripTypeClass(trip?.tripType)">
                    {{ getTripTypeText(trip?.tripType) }}
                  </span>
                </div>
                <div class="info-item">
                  <label>Status:</label>
                  <span [class]="getStatusClass(trip?.status)">
                    {{ getStatusText(trip?.status) }}
                  </span>
                </div>
                <div class="info-item">
                  <label>Distance:</label>
                  <span>{{ formatDistance(trip?.distance || 0) }}</span>
                </div>
                <div class="info-item">
                  <label>Duration:</label>
                  <span>{{ formatDuration(trip?.duration || 0) }}</span>
                </div>
                <div class="info-item">
                  <label>Created:</label>
                  <span>{{ trip?.createdAt | date:'MMM dd, yyyy HH:mm' }}</span>
                </div>
              </div>
            </div>

            <!-- Route Information -->
            <div class="info-section">
              <h3><i class="fas fa-map"></i> Route Information</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Pickup Location:</label>
                  <span>{{ trip?.pickupLocation }}</span>
                </div>
                <div class="info-item">
                  <label>Dropoff Location:</label>
                  <span>{{ trip?.dropoffLocation }}</span>
                </div>
                <div class="info-item">
                  <label>Estimated Distance:</label>
                  <span>{{ formatDistance(trip?.distance || 0) }}</span>
                </div>
                <div class="info-item">
                  <label>Actual Distance:</label>
                  <span>{{ formatDistance(trip?.actualDistance || trip?.distance || 0) }}</span>
                </div>
                <div class="info-item">
                  <label>Estimated Duration:</label>
                  <span>{{ formatDuration(trip?.estimatedDuration || trip?.duration || 0) }}</span>
                </div>
                <div class="info-item">
                  <label>Actual Duration:</label>
                  <span>{{ formatDuration(trip?.duration || 0) }}</span>
                </div>
              </div>
            </div>

            <!-- Participants -->
            <div class="info-section">
              <h3><i class="fas fa-users"></i> Participants</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Passenger:</label>
                  <span>{{ trip?.passengerName }} (ID: {{ trip?.passengerId }})</span>
                </div>
                <div class="info-item">
                  <label>Driver:</label>
                  <span>{{ trip?.driverName }} (ID: {{ trip?.driverId }})</span>
                </div>
                <div class="info-item">
                  <label>Vehicle:</label>
                  <span>{{ trip?.vehicleInfo }} ({{ trip?.vehicleId }})</span>
                </div>
              </div>
            </div>

            <!-- Timing Information -->
            <div class="info-section">
              <h3><i class="fas fa-clock"></i> Timing Information</h3>
              <div class="info-list">
                <div class="info-item">
                  <label>Scheduled Time:</label>
                  <span>{{ trip?.scheduledTime | date:'MMM dd, yyyy HH:mm' }}</span>
                </div>
                <div class="info-item">
                  <label>Actual Start:</label>
                  <span>{{ trip?.actualStartTime ? (trip?.actualStartTime | date:'MMM dd, yyyy HH:mm') : 'Not started' }}</span>
                </div>
                <div class="info-item">
                  <label>Actual End:</label>
                  <span>{{ trip?.actualEndTime ? (trip?.actualEndTime | date:'MMM dd, yyyy HH:mm') : 'Not completed' }}</span>
                </div>
                <div class="info-item">
                  <label>Delay:</label>
                  <span [class]="getDelayClass()">{{ getDelayText() }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Fare Breakdown -->
          <div class="fare-breakdown">
            <h3><i class="fas fa-receipt"></i> Fare Breakdown</h3>
            <div class="fare-grid">
              <div class="fare-item">
                <label>Base Fare:</label>
                <span>{{ formatCurrency(trip?.baseFare || 0) }}</span>
              </div>
              <div class="fare-item">
                <label>Distance Fare:</label>
                <span>{{ formatCurrency(trip?.distanceFare || 0) }}</span>
              </div>
              <div class="fare-item">
                <label>Time Fare:</label>
                <span>{{ formatCurrency(trip?.timeFare || 0) }}</span>
              </div>
              <div class="fare-item" *ngIf="trip?.surgeMultiplier && (trip?.surgeMultiplier || 0) > 1">
                <label>Surge ({{ trip?.surgeMultiplier }}x):</label>
                <span>{{ formatCurrency((trip?.baseFare || 0) * ((trip?.surgeMultiplier || 1) - 1)) }}</span>
              </div>
              <div class="fare-item" *ngIf="trip?.discount && (trip?.discount || 0) > 0">
                <label>Discount:</label>
                <span class="discount">-{{ formatCurrency(trip?.discount || 0) }}</span>
              </div>
              <div class="fare-total">
                <label>Total Fare:</label>
                <span>{{ formatCurrency(trip?.fare || 0) }}</span>
              </div>
            </div>
          </div>

          <!-- Payment Information -->
          <div class="payment-section">
            <h3><i class="fas fa-credit-card"></i> Payment Information</h3>
            <div class="payment-grid">
              <div class="payment-item">
                <label>Payment Status:</label>
                <span [class]="getPaymentStatusClass(trip?.paymentStatus)">
                  {{ getPaymentStatusText(trip?.paymentStatus) }}
                </span>
              </div>
              <div class="payment-item">
                <label>Payment Method:</label>
                <span>{{ trip?.paymentMethod || 'Not specified' }}</span>
              </div>
              <div class="payment-item">
                <label>Amount:</label>
                <span>{{ formatCurrency(trip?.fare || 0) }}</span>
              </div>
            </div>
          </div>

          <!-- Cancellation Information -->
          <div class="cancellation-section" *ngIf="trip?.status === 'cancelled'">
            <h3><i class="fas fa-times-circle"></i> Cancellation Information</h3>
            <div class="cancellation-grid">
              <div class="cancellation-item">
                <label>Cancelled By:</label>
                <span>{{ trip?.cancelledBy || 'Unknown' }}</span>
              </div>
              <div class="cancellation-item">
                <label>Cancellation Time:</label>
                <span>{{ trip?.cancellationTime | date:'MMM dd, yyyy HH:mm' }}</span>
              </div>
              <div class="cancellation-item">
                <label>Reason:</label>
                <span>{{ trip?.cancellationReason || 'No reason provided' }}</span>
              </div>
            </div>
          </div>

          <!-- Notes -->
          <div class="notes-section" *ngIf="trip?.notes">
            <h3><i class="fas fa-sticky-note"></i> Notes</h3>
            <div class="notes-content">
              <p>{{ trip?.notes }}</p>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="detail-actions">
          <button class="btn-secondary" (click)="closeDetail()">Close</button>
          <button class="btn-primary" (click)="editTrip()" *ngIf="trip?.status === 'scheduled'">Edit Trip</button>
          <button class="btn-warning" (click)="cancelTrip()" *ngIf="trip?.status === 'scheduled' || trip?.status === 'in_progress'">Cancel Trip</button>
          <button class="btn-success" (click)="completeTrip()" *ngIf="trip?.status === 'in_progress'">Complete Trip</button>
        </div>
      </div>
    </div>
  `,
  styleUrl: './trip-detail.css'
})
export class TripDetailComponent {
  @Input() trip: TripDetailInfo | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() edit = new EventEmitter<TripDetailInfo>();
  @Output() cancel = new EventEmitter<TripDetailInfo>();
  @Output() complete = new EventEmitter<TripDetailInfo>();

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  }

  formatDistance(distance: number): string {
    return `${distance.toFixed(1)} km`;
  }

  formatDuration(duration: number): string {
    const hours = Math.floor(duration / 60);
    const minutes = duration % 60;
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  }

  getStatusClass(status: string | undefined): string {
    switch (status) {
      case 'scheduled': return 'scheduled';
      case 'in_progress': return 'in-progress';
      case 'completed': return 'completed';
      case 'cancelled': return 'cancelled';
      default: return 'unknown';
    }
  }

  getStatusText(status: string | undefined): string {
    switch (status) {
      case 'scheduled': return 'Scheduled';
      case 'in_progress': return 'In Progress';
      case 'completed': return 'Completed';
      case 'cancelled': return 'Cancelled';
      default: return 'Unknown';
    }
  }

  getTripTypeClass(tripType: string | undefined): string {
    switch (tripType) {
      case 'standard': return 'standard';
      case 'premium': return 'premium';
      case 'shared': return 'shared';
      default: return 'standard';
    }
  }

  getTripTypeText(tripType: string | undefined): string {
    switch (tripType) {
      case 'standard': return 'Standard';
      case 'premium': return 'Premium';
      case 'shared': return 'Shared';
      default: return 'Standard';
    }
  }

  getPaymentStatusClass(status: string | undefined): string {
    switch (status) {
      case 'pending': return 'pending';
      case 'completed': return 'completed';
      case 'failed': return 'failed';
      default: return 'pending';
    }
  }

  getPaymentStatusText(status: string | undefined): string {
    switch (status) {
      case 'pending': return 'Pending';
      case 'completed': return 'Completed';
      case 'failed': return 'Failed';
      default: return 'Pending';
    }
  }

  getDelayClass(): string {
    if (!this.trip?.scheduledTime || !this.trip?.actualStartTime) return '';
    const scheduled = new Date(this.trip.scheduledTime);
    const actual = new Date(this.trip.actualStartTime);
    const delay = actual.getTime() - scheduled.getTime();
    return delay > 0 ? 'delay' : 'on-time';
  }

  getDelayText(): string {
    if (!this.trip?.scheduledTime || !this.trip?.actualStartTime) return 'N/A';
    const scheduled = new Date(this.trip.scheduledTime);
    const actual = new Date(this.trip.actualStartTime);
    const delay = actual.getTime() - scheduled.getTime();
    const delayMinutes = Math.round(delay / (1000 * 60));
    
    if (delayMinutes > 0) {
      return `${delayMinutes} min late`;
    } else if (delayMinutes < 0) {
      return `${Math.abs(delayMinutes)} min early`;
    } else {
      return 'On time';
    }
  }

  closeDetail(): void {
    this.close.emit();
  }

  editTrip(): void {
    if (this.trip) {
      this.edit.emit(this.trip);
    }
  }

  cancelTrip(): void {
    if (this.trip) {
      this.cancel.emit(this.trip);
    }
  }

  completeTrip(): void {
    if (this.trip) {
      this.complete.emit(this.trip);
    }
  }
}
