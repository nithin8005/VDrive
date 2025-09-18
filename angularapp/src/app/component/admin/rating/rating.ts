import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationDropdownComponent } from '../../shared/navigation-dropdown/navigation-dropdown';

interface RatingInfo {
  id: number;
  ratingId: string;
  tripId: string;
  passengerId: number;
  passengerName: string;
  driverId: number;
  driverName: string;
  rating: number;
  comment: string;
  ratingType: 'driver_to_passenger' | 'passenger_to_driver';
  createdAt: string;
  isVisible: boolean;
}

@Component({
  selector: 'app-rating',
  imports: [CommonModule, FormsModule, NavigationDropdownComponent],
  templateUrl: './rating.html',
  styleUrl: './rating.css'
})
export class Rating implements OnInit {
  ratings: RatingInfo[] = [];
  filteredRatings: RatingInfo[] = [];
  showAddModal: boolean = false;
  showEditModal: boolean = false;
  showDeleteModal: boolean = false;
  selectedRating: RatingInfo | null = null;
  searchTerm: string = '';
  filterType: string = 'all';
  filterRating: string = 'all';
  sortBy: string = 'createdAt';
  sortOrder: 'asc' | 'desc' = 'desc';

  constructor(private router: Router) {}

  newRating: RatingInfo = {
    id: 0,
    ratingId: '',
    tripId: '',
    passengerId: 0,
    passengerName: '',
    driverId: 0,
    driverName: '',
    rating: 5,
    comment: '',
    ratingType: 'passenger_to_driver',
    createdAt: new Date().toISOString(),
    isVisible: true
  };

  ngOnInit(): void {
    this.loadMockData();
    this.filterRatings();
  }

  loadMockData(): void {
    this.ratings = [
      {
        id: 1,
        ratingId: 'R001',
        tripId: 'T001',
        passengerId: 1,
        passengerName: 'Alice Johnson',
        driverId: 1,
        driverName: 'John Smith',
        rating: 5,
        comment: 'Excellent service! Very professional and friendly.',
        ratingType: 'passenger_to_driver',
        createdAt: '2024-01-15T10:30:00Z',
        isVisible: true
      },
      {
        id: 2,
        ratingId: 'R002',
        tripId: 'T002',
        passengerId: 2,
        passengerName: 'Bob Smith',
        driverId: 2,
        driverName: 'Sarah Johnson',
        rating: 4,
        comment: 'Good driver, arrived on time.',
        ratingType: 'passenger_to_driver',
        createdAt: '2024-01-14T15:45:00Z',
        isVisible: true
      },
      {
        id: 3,
        ratingId: 'R003',
        tripId: 'T003',
        passengerId: 3,
        passengerName: 'Carol Williams',
        driverId: 1,
        driverName: 'John Smith',
        rating: 3,
        comment: 'Average experience, could be better.',
        ratingType: 'passenger_to_driver',
        createdAt: '2024-01-13T09:20:00Z',
        isVisible: true
      }
    ];
  }

  filterRatings(): void {
    let filtered = [...this.ratings];

    // Filter by search term
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(rating => 
        rating.passengerName.toLowerCase().includes(term) ||
        rating.driverName.toLowerCase().includes(term) ||
        rating.comment.toLowerCase().includes(term) ||
        rating.tripId.toLowerCase().includes(term)
      );
    }

    // Filter by type
    if (this.filterType !== 'all') {
      filtered = filtered.filter(rating => rating.ratingType === this.filterType);
    }

    // Filter by rating
    if (this.filterRating !== 'all') {
      const ratingValue = parseInt(this.filterRating);
      filtered = filtered.filter(rating => rating.rating === ratingValue);
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (this.sortBy) {
        case 'createdAt':
          aValue = new Date(a.createdAt);
          bValue = new Date(b.createdAt);
          break;
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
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
          aValue = new Date(a.createdAt);
          bValue = new Date(b.createdAt);
      }

      if (aValue < bValue) return this.sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return this.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    this.filteredRatings = filtered;
  }

  onSearchChange(): void {
    this.filterRatings();
  }

  onFilterChange(): void {
    this.filterRatings();
  }

  onSortChange(): void {
    this.filterRatings();
  }

  toggleSortOrder(): void {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.filterRatings();
  }

  openAddModal(): void {
    this.newRating = {
      id: 0,
      ratingId: '',
      tripId: '',
      passengerId: 0,
      passengerName: '',
      driverId: 0,
      driverName: '',
      rating: 5,
      comment: '',
      ratingType: 'passenger_to_driver',
      createdAt: new Date().toISOString(),
      isVisible: true
    };
    this.showAddModal = true;
  }

  openEditModal(rating: RatingInfo): void {
    this.selectedRating = { ...rating };
    this.showEditModal = true;
  }

  openDeleteModal(rating: RatingInfo): void {
    this.selectedRating = rating;
    this.showDeleteModal = true;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.showDeleteModal = false;
    this.selectedRating = null;
  }

  addRating(): void {
    if (this.newRating.passengerName && this.newRating.driverName) {
      this.newRating.id = Math.max(...this.ratings.map(r => r.id)) + 1;
      this.newRating.ratingId = `R${String(this.newRating.id).padStart(3, '0')}`;
      this.ratings.push({ ...this.newRating });
      this.filterRatings();
      this.closeModals();
    }
  }

  updateRating(): void {
    if (this.selectedRating) {
      const index = this.ratings.findIndex(r => r.id === this.selectedRating!.id);
      if (index !== -1) {
        this.ratings[index] = { ...this.selectedRating };
        this.filterRatings();
        this.closeModals();
      }
    }
  }

  deleteRating(): void {
    if (this.selectedRating) {
      this.ratings = this.ratings.filter(r => r.id !== this.selectedRating!.id);
      this.filterRatings();
      this.closeModals();
    }
  }

  toggleRatingVisibility(rating: RatingInfo): void {
    rating.isVisible = !rating.isVisible;
    this.filterRatings();
  }

  getRatingStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  getRatingTypeText(type: string): string {
    return type === 'passenger_to_driver' ? 'Passenger → Driver' : 'Driver → Passenger';
  }

  getTotalRatings(): number {
    return this.ratings.length;
  }

  getAverageRating(): string {
    if (this.ratings.length === 0) return '0.0';
    const total = this.ratings.reduce((sum, r) => sum + r.rating, 0);
    return (total / this.ratings.length).toFixed(1);
  }

  getRatingDistribution(): { [key: number]: number } {
    const distribution: { [key: number]: number } = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    this.ratings.forEach(rating => {
      distribution[rating.rating]++;
    });
    return distribution;
  }

  onAddButtonClick(): void {
    this.openAddModal();
  }
}
