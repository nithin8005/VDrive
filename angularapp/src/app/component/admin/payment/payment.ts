import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationDropdownComponent } from '../../shared/navigation-dropdown/navigation-dropdown';

interface PaymentInfo {
  id: number;
  paymentId: string;
  passengerId: number;
  passengerName: string;
  driverId: number;
  driverName: string;
  tripId: number;
  amount: number;
  currency: string;
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  transactionId: string;
  paymentDate: string;
  processedDate: string;
  refundAmount: number;
  refundDate: string;
  notes: string;
}

@Component({
  selector: 'app-payment',
  imports: [CommonModule, FormsModule, NavigationDropdownComponent],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class Payment implements OnInit {
  payments: PaymentInfo[] = [];
  filteredPayments: PaymentInfo[] = [];
  showAddModal: boolean = false;
  showEditModal: boolean = false;
  showDeleteModal: boolean = false;
  selectedPayment: PaymentInfo | null = null;
  searchTerm: string = '';
  filterStatus: string = 'all';
  filterMethod: string = 'all';
  sortBy: string = 'date';
  sortOrder: 'asc' | 'desc' = 'desc';

  constructor(private router: Router) {}

  newPayment: PaymentInfo = {
    id: 0,
    paymentId: '',
    passengerId: 0,
    passengerName: '',
    driverId: 0,
    driverName: '',
    tripId: 0,
    amount: 0,
    currency: 'INR',
    paymentMethod: 'Credit Card',
    paymentStatus: 'pending',
    transactionId: '',
    paymentDate: new Date().toISOString().split('T')[0],
    processedDate: '',
    refundAmount: 0,
    refundDate: '',
    notes: ''
  };

  ngOnInit(): void {
    this.loadMockData();
    this.filterPayments();
  }

  loadMockData(): void {
    this.payments = [
      {
        id: 1,
        paymentId: 'PAY-001',
        passengerId: 1,
        passengerName: 'Nithin R',
        driverId: 1,
        driverName: 'Rajesh Kumar',
        tripId: 101,
        amount: 250.00,
        currency: 'INR',
        paymentMethod: 'Credit Card',
        paymentStatus: 'completed',
        transactionId: 'TXN-123456789',
        paymentDate: '2024-01-15',
        processedDate: '2024-01-15',
        refundAmount: 0,
        refundDate: '',
        notes: 'Trip from Airport to City Center'
      },
      {
        id: 2,
        paymentId: 'PAY-002',
        passengerId: 2,
        passengerName: 'Akash C R',
        driverId: 2,
        driverName: 'Suresh Patel',
        tripId: 102,
        amount: 180.50,
        currency: 'INR',
        paymentMethod: 'UPI',
        paymentStatus: 'completed',
        transactionId: 'TXN-987654321',
        paymentDate: '2024-01-15',
        processedDate: '2024-01-15',
        refundAmount: 0,
        refundDate: '',
        notes: 'Short city ride'
      },
      {
        id: 3,
        paymentId: 'PAY-003',
        passengerId: 3,
        passengerName: 'Carol Williams',
        driverId: 3,
        driverName: 'Amit Singh',
        tripId: 103,
        amount: 320.75,
        currency: 'INR',
        paymentMethod: 'Debit Card',
        paymentStatus: 'pending',
        transactionId: 'TXN-456789123',
        paymentDate: '2024-01-16',
        processedDate: '',
        refundAmount: 0,
        refundDate: '',
        notes: 'Long distance trip'
      },
      {
        id: 4,
        paymentId: 'PAY-004',
        passengerId: 4,
        passengerName: 'David Brown',
        driverId: 1,
        driverName: 'Rajesh Kumar',
        tripId: 104,
        amount: 150.00,
        currency: 'INR',
        paymentMethod: 'Cash',
        paymentStatus: 'completed',
        transactionId: 'CASH-001',
        paymentDate: '2024-01-16',
        processedDate: '2024-01-16',
        refundAmount: 0,
        refundDate: '',
        notes: 'Cash payment received'
      },
      {
        id: 5,
        paymentId: 'PAY-005',
        passengerId: 5,
        passengerName: 'Emma Davis',
        driverId: 4,
        driverName: 'Vikram Sharma',
        tripId: 105,
        amount: 450.00,
        currency: 'INR',
        paymentMethod: 'Credit Card',
        paymentStatus: 'failed',
        transactionId: 'TXN-FAIL-001',
        paymentDate: '2024-01-17',
        processedDate: '',
        refundAmount: 0,
        refundDate: '',
        notes: 'Payment failed - insufficient funds'
      },
      {
        id: 6,
        paymentId: 'PAY-006',
        passengerId: 1,
        passengerName: 'Nithin R',
        driverId: 2,
        driverName: 'Suresh Patel',
        tripId: 106,
        amount: 200.00,
        currency: 'INR',
        paymentMethod: 'UPI',
        paymentStatus: 'refunded',
        transactionId: 'TXN-REF-001',
        paymentDate: '2024-01-17',
        processedDate: '2024-01-17',
        refundAmount: 200.00,
        refundDate: '2024-01-18',
        notes: 'Trip cancelled - full refund processed'
      }
    ];
  }

  filterPayments(): void {
    let filtered = [...this.payments];

    // Filter by search term
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(payment => 
        payment.paymentId.toLowerCase().includes(term) ||
        payment.passengerName.toLowerCase().includes(term) ||
        payment.driverName.toLowerCase().includes(term) ||
        payment.transactionId.toLowerCase().includes(term) ||
        payment.notes.toLowerCase().includes(term)
      );
    }

    // Filter by status
    if (this.filterStatus !== 'all') {
      filtered = filtered.filter(payment => payment.paymentStatus === this.filterStatus);
    }

    // Filter by payment method
    if (this.filterMethod !== 'all') {
      filtered = filtered.filter(payment => payment.paymentMethod === this.filterMethod);
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (this.sortBy) {
        case 'date':
          aValue = new Date(a.paymentDate);
          bValue = new Date(b.paymentDate);
          break;
        case 'amount':
          aValue = a.amount;
          bValue = b.amount;
          break;
        case 'status':
          aValue = a.paymentStatus;
          bValue = b.paymentStatus;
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
          aValue = new Date(a.paymentDate);
          bValue = new Date(b.paymentDate);
      }

      if (aValue < bValue) return this.sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return this.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    this.filteredPayments = filtered;
  }

  onSearchChange(): void {
    this.filterPayments();
  }

  onFilterChange(): void {
    this.filterPayments();
  }

  onSortChange(): void {
    this.filterPayments();
  }

  toggleSortOrder(): void {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.filterPayments();
  }

  openAddModal(): void {
    this.newPayment = {
      id: 0,
      paymentId: this.generatePaymentId(),
      passengerId: 0,
      passengerName: '',
      driverId: 0,
      driverName: '',
      tripId: 0,
      amount: 0,
      currency: 'INR',
      paymentMethod: 'Credit Card',
      paymentStatus: 'pending',
      transactionId: '',
      paymentDate: new Date().toISOString().split('T')[0],
      processedDate: '',
      refundAmount: 0,
      refundDate: '',
      notes: ''
    };
    this.showAddModal = true;
  }

  openEditModal(payment: PaymentInfo): void {
    this.selectedPayment = { ...payment };
    this.showEditModal = true;
  }

  openDeleteModal(payment: PaymentInfo): void {
    this.selectedPayment = payment;
    this.showDeleteModal = true;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.showDeleteModal = false;
    this.selectedPayment = null;
  }

  addPayment(): void {
    if (this.newPayment.passengerName && this.newPayment.driverName && this.newPayment.amount > 0) {
      this.newPayment.id = Math.max(...this.payments.map(p => p.id)) + 1;
      this.payments.push({ ...this.newPayment });
      this.filterPayments();
      this.closeModals();
    }
  }

  updatePayment(): void {
    if (this.selectedPayment) {
      const index = this.payments.findIndex(p => p.id === this.selectedPayment!.id);
      if (index !== -1) {
        this.payments[index] = { ...this.selectedPayment };
        this.filterPayments();
        this.closeModals();
      }
    }
  }

  deletePayment(): void {
    if (this.selectedPayment) {
      this.payments = this.payments.filter(p => p.id !== this.selectedPayment!.id);
      this.filterPayments();
      this.closeModals();
    }
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'completed': return 'status-completed';
      case 'pending': return 'status-pending';
      case 'failed': return 'status-failed';
      case 'refunded': return 'status-refunded';
      default: return 'status-pending';
    }
  }

  getStatusText(status: string): string {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  getMethodBadgeClass(method: string): string {
    switch (method) {
      case 'Credit Card': return 'method-credit';
      case 'Debit Card': return 'method-debit';
      case 'UPI': return 'method-upi';
      case 'Cash': return 'method-cash';
      case 'PayPal': return 'method-paypal';
      default: return 'method-default';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  }

  generatePaymentId(): string {
    const timestamp = Date.now();
    return `PAY-${timestamp.toString().slice(-6)}`;
  }

  getTotalPayments(): number {
    return this.payments.length;
  }

  getCompletedPayments(): number {
    return this.payments.filter(p => p.paymentStatus === 'completed').length;
  }

  getTotalRevenue(): string {
    const total = this.payments
      .filter(p => p.paymentStatus === 'completed')
      .reduce((sum, p) => sum + p.amount, 0);
    return this.formatCurrency(total);
  }

  getPendingPayments(): number {
    return this.payments.filter(p => p.paymentStatus === 'pending').length;
  }

  getFailedPayments(): number {
    return this.payments.filter(p => p.paymentStatus === 'failed').length;
  }

  getRefundedAmount(): string {
    const total = this.payments
      .filter(p => p.paymentStatus === 'refunded')
      .reduce((sum, p) => sum + p.refundAmount, 0);
    return this.formatCurrency(total);
  }

  onAddButtonClick(): void {
    this.openAddModal();
  }
}