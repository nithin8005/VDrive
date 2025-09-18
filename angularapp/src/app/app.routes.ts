import { Routes } from '@angular/router';
import { Login } from './component/admin/login/login';
import { Dashboard } from './component/admin/dashboard/dashboard';
import { Driver } from './component/admin/driver/driver';
import { Passanger } from './component/admin/passenger/passenger';
import { Payment } from './component/admin/payment/payment';
import { Rating } from './component/admin/rating/rating';
import { Trip } from './component/admin/trip/trip';
import { Vehicle } from './component/admin/vehicle/vehicle';
import { LandingComponent } from './component/website/landing/landing';
import { AboutComponent } from './component/website/about/about';
import { ContactComponent } from './component/website/contact/contact';
import { CustomerHomeComponent } from './component/website/customer/home/home';
import { CustomerBookingComponent } from './component/website/customer/booking/booking';
import { DriverProfileComponent } from './component/website/customer/driver-profile/driver-profile';
import { QuickBookComponent } from './component/website/customer/quick-book/quick-book';
import { DriverLoginComponent } from './component/website/driver/driver-login/driver-login';
import { DriverDashboardComponent } from './component/website/driver/driver-dashboard/driver-dashboard';

export const routes: Routes = [
  // Landing Page (Default)
  { path: '', component: LandingComponent },
  { path: 'landing', component: LandingComponent },
  
  // About Page
  { path: 'about', component: AboutComponent },
  
  // Contact Page
  { path: 'contact', component: ContactComponent },
  
  // Admin Routes
  { path: 'admin/login', component: Login },
  { path: 'admin/dashboard', component: Dashboard },
  
  // Customer Routes
  { path: 'customer', component: CustomerHomeComponent },
  { path: 'customer/home', component: CustomerHomeComponent },
  { path: 'customer/booking', component: CustomerBookingComponent },
  { path: 'customer/driver-profile', component: DriverProfileComponent },
  { path: 'customer/quick-book/:vehicleType', component: QuickBookComponent },
  
  // Driver Routes
  { path: 'driver/login', component: DriverLoginComponent },
  { path: 'driver/dashboard', component: DriverDashboardComponent },
  
  // Default redirect to landing page
  { path: '**', redirectTo: '/' }
];
