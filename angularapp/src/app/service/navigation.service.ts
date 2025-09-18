import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface NavigationItem {
  label: string;
  route: string;
  icon: string;
  isLogout?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  public readonly navigationItems: NavigationItem[] = [
    {
      label: 'Dashboard',
      route: '/dashboard',
      icon: 'fas fa-tachometer-alt'
    },
    {
      label: 'Drivers',
      route: '/drivers',
      icon: 'fas fa-user-tie'
    },
    {
      label: 'Passengers',
      route: '/passengers',
      icon: 'fas fa-users'
    },
    {
      label: 'Payments',
      route: '/payments',
      icon: 'fas fa-credit-card'
    },
    {
      label: 'Vehicles',
      route: '/vehicles',
      icon: 'fas fa-car-side'
    },
    {
      label: 'Trips',
      route: '/trips',
      icon: 'fas fa-route'
    },
    {
      label: 'Ratings',
      route: '/ratings',
      icon: 'fas fa-star'
    }
  ];

  public readonly logoutItem: NavigationItem = {
    label: 'Logout',
    route: '/login',
    icon: 'fas fa-sign-out-alt',
    isLogout: true
  };

  constructor(private router: Router) {}

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  logout(): void {
    // Clear login state
    sessionStorage.removeItem('isLoggedIn');
    localStorage.removeItem('rememberMe');
    localStorage.removeItem('userEmail');
    
    // Navigate back to login page
    this.router.navigate(['/login']);
  }
}
