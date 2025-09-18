import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Booking {
  id: string;
  customerName: string;
  customerPhone: string;
  pickupLocation: string;
  dropoffLocation: string;
  vehicleType: string;
  vehicleName: string;
  estimatedFare: number;
  bookingTime: Date;
  status: 'pending' | 'accepted' | 'in-progress' | 'completed' | 'cancelled';
  distance: number;
  estimatedDuration: number;
  driverId?: string;
  driverName?: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private bookingsSubject = new BehaviorSubject<Booking[]>([]);
  public bookings$ = this.bookingsSubject.asObservable();

  private currentBookings: Booking[] = [];

  constructor() {
    this.initializeMockBookings();
  }

  // Initialize with mock data
  private initializeMockBookings(): void {
    this.currentBookings = [
      {
        id: 'BK001',
        customerName: 'Priya Sharma',
        customerPhone: '+91 98765 43210',
        pickupLocation: 'MG Road, Bangalore',
        dropoffLocation: 'Koramangala, Bangalore',
        vehicleType: 'auto',
        vehicleName: 'Auto Rickshaw',
        estimatedFare: 85,
        bookingTime: new Date(),
        status: 'pending',
        distance: 6.2,
        estimatedDuration: 25
      },
      {
        id: 'BK002',
        customerName: 'Amit Singh',
        customerPhone: '+91 87654 32109',
        pickupLocation: 'Indiranagar, Bangalore',
        dropoffLocation: 'Whitefield, Bangalore',
        vehicleType: 'car',
        vehicleName: 'Car',
        estimatedFare: 180,
        bookingTime: new Date(Date.now() - 15 * 60 * 1000),
        status: 'pending',
        distance: 12.5,
        estimatedDuration: 35
      },
      {
        id: 'BK003',
        customerName: 'Sneha Patel',
        customerPhone: '+91 76543 21098',
        pickupLocation: 'Jayanagar, Bangalore',
        dropoffLocation: 'Malleshwaram, Bangalore',
        vehicleType: 'bike',
        vehicleName: 'Bike Taxi',
        estimatedFare: 65,
        bookingTime: new Date(Date.now() - 30 * 60 * 1000),
        status: 'accepted',
        distance: 8.1,
        estimatedDuration: 20,
        driverId: 'DR001',
        driverName: 'Rajesh Kumar'
      },
      {
        id: 'BK004',
        customerName: 'Vikram Reddy',
        customerPhone: '+91 65432 10987',
        pickupLocation: 'Electronic City, Bangalore',
        dropoffLocation: 'HSR Layout, Bangalore',
        vehicleType: 'suv',
        vehicleName: 'SUV',
        estimatedFare: 220,
        bookingTime: new Date(Date.now() - 45 * 60 * 1000),
        status: 'in-progress',
        distance: 15.3,
        estimatedDuration: 40,
        driverId: 'DR001',
        driverName: 'Rajesh Kumar'
      }
    ];
    
    this.bookingsSubject.next([...this.currentBookings]);
  }

  // Get all bookings
  getAllBookings(): Observable<Booking[]> {
    return this.bookings$;
  }

  // Get bookings by status
  getBookingsByStatus(status: string): Booking[] {
    return this.currentBookings.filter(booking => booking.status === status);
  }

  // Get bookings by vehicle type
  getBookingsByVehicleType(vehicleType: string): Booking[] {
    return this.currentBookings.filter(booking => booking.vehicleType === vehicleType);
  }

  // Get bookings for a specific driver
  getDriverBookings(driverId: string): Booking[] {
    return this.currentBookings.filter(booking => booking.driverId === driverId);
  }

  // Create a new booking (when customer books)
  createBooking(bookingData: Partial<Booking>): Booking {
    const newBooking: Booking = {
      id: this.generateBookingId(),
      customerName: bookingData.customerName || '',
      customerPhone: bookingData.customerPhone || '',
      pickupLocation: bookingData.pickupLocation || '',
      dropoffLocation: bookingData.dropoffLocation || '',
      vehicleType: bookingData.vehicleType || '',
      vehicleName: bookingData.vehicleName || '',
      estimatedFare: bookingData.estimatedFare || 0,
      bookingTime: new Date(),
      status: 'pending',
      distance: bookingData.distance || 0,
      estimatedDuration: bookingData.estimatedDuration || 0
    };

    this.currentBookings.unshift(newBooking);
    this.bookingsSubject.next([...this.currentBookings]);
    
    console.log('New booking created:', newBooking);
    return newBooking;
  }

  // Update booking status
  updateBookingStatus(bookingId: string, status: Booking['status'], driverId?: string, driverName?: string): boolean {
    const bookingIndex = this.currentBookings.findIndex(booking => booking.id === bookingId);
    
    if (bookingIndex !== -1) {
      this.currentBookings[bookingIndex].status = status;
      
      if (driverId && driverName) {
        this.currentBookings[bookingIndex].driverId = driverId;
        this.currentBookings[bookingIndex].driverName = driverName;
      }
      
      this.bookingsSubject.next([...this.currentBookings]);
      console.log(`Booking ${bookingId} status updated to: ${status}`);
      return true;
    }
    
    return false;
  }

  // Accept booking
  acceptBooking(bookingId: string, driverId: string, driverName: string): boolean {
    return this.updateBookingStatus(bookingId, 'accepted', driverId, driverName);
  }

  // Start ride
  startRide(bookingId: string): boolean {
    return this.updateBookingStatus(bookingId, 'in-progress');
  }

  // Complete ride
  completeRide(bookingId: string): boolean {
    return this.updateBookingStatus(bookingId, 'completed');
  }

  // Cancel booking
  cancelBooking(bookingId: string): boolean {
    return this.updateBookingStatus(bookingId, 'cancelled');
  }

  // Get booking by ID
  getBookingById(bookingId: string): Booking | undefined {
    return this.currentBookings.find(booking => booking.id === bookingId);
  }

  // Generate unique booking ID
  private generateBookingId(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 5);
    return `BK${timestamp}${random}`.toUpperCase();
  }

  // Simulate real-time booking updates (for demo purposes)
  simulateNewBooking(): void {
    const mockCustomers = [
      { name: 'Ravi Kumar', phone: '+91 91234 56789' },
      { name: 'Sunita Devi', phone: '+91 92345 67890' },
      { name: 'Arjun Patel', phone: '+91 93456 78901' },
      { name: 'Meera Singh', phone: '+91 94567 89012' }
    ];

    const mockLocations = [
      { pickup: 'Cubbon Park, Bangalore', dropoff: 'UB City, Bangalore' },
      { pickup: 'Lalbagh, Bangalore', dropoff: 'Commercial Street, Bangalore' },
      { pickup: 'Vidhana Soudha, Bangalore', dropoff: 'Bangalore Palace, Bangalore' },
      { pickup: 'ISKCON Temple, Bangalore', dropoff: 'Forum Mall, Bangalore' }
    ];

    const vehicleTypes = [
      { type: 'auto', name: 'Auto Rickshaw', baseFare: 30, perKm: 12 },
      { type: 'bike', name: 'Bike Taxi', baseFare: 25, perKm: 8 },
      { type: 'car', name: 'Car', baseFare: 50, perKm: 15 },
      { type: 'suv', name: 'SUV', baseFare: 80, perKm: 20 }
    ];

    const randomCustomer = mockCustomers[Math.floor(Math.random() * mockCustomers.length)];
    const randomLocation = mockLocations[Math.floor(Math.random() * mockLocations.length)];
    const randomVehicle = vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)];
    const distance = Math.floor(Math.random() * 15) + 3; // 3-18 km
    const fare = randomVehicle.baseFare + (distance * randomVehicle.perKm);

    const newBooking: Partial<Booking> = {
      customerName: randomCustomer.name,
      customerPhone: randomCustomer.phone,
      pickupLocation: randomLocation.pickup,
      dropoffLocation: randomLocation.dropoff,
      vehicleType: randomVehicle.type,
      vehicleName: randomVehicle.name,
      estimatedFare: fare,
      distance: distance,
      estimatedDuration: Math.floor(distance * 2.5) + 10 // Rough estimate
    };

    this.createBooking(newBooking);
  }

  // Start simulation of new bookings (for demo)
  startBookingSimulation(): void {
    // Simulate a new booking every 30-60 seconds
    setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance every interval
        this.simulateNewBooking();
      }
    }, 30000); // 30 seconds
  }
}

