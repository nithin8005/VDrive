import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService, NavigationItem } from '../../../service/navigation.service';

@Component({
  selector: 'app-navigation-dropdown',
  imports: [CommonModule],
  template: `
    <div class="dropdown-container">
      <button class="dropdown-toggle" (click)="toggleDropdown()">
        <i class="fas fa-bars"></i>
        Navigation
        <i class="fas fa-chevron-down" [class.rotated]="showDropdown"></i>
      </button>
      <div class="dropdown-menu" [class.show]="showDropdown">
        <button 
          *ngFor="let item of navigationItems" 
          class="dropdown-item"
          [class.logout-item]="item.isLogout"
          (click)="onItemClick(item)">
          <i [class]="item.icon"></i>
          {{ item.label }}
        </button>
        <div class="dropdown-divider"></div>
        <button 
          class="dropdown-item logout-item" 
          (click)="onLogoutClick()">
          <i [class]="logoutItem.icon"></i>
          {{ logoutItem.label }}
        </button>
      </div>
    </div>
  `,
  styleUrl: './navigation-dropdown.css'
})
export class NavigationDropdownComponent {
  @Input() currentPage: string = '';
  @Output() addButtonClick = new EventEmitter<void>();

  showDropdown: boolean = false;
  navigationItems: NavigationItem[];
  logoutItem: NavigationItem;

  constructor(private navigationService: NavigationService) {
    this.navigationItems = this.navigationService.navigationItems;
    this.logoutItem = this.navigationService.logoutItem;
  }

  toggleDropdown(): void {
    this.showDropdown = !this.showDropdown;
  }

  onItemClick(item: NavigationItem): void {
    if (item.route !== this.currentPage) {
      this.navigationService.navigateTo(item.route);
    }
    this.showDropdown = false;
  }

  onLogoutClick(): void {
    this.navigationService.logout();
    this.showDropdown = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    const dropdownContainer = target.closest('.dropdown-container');
    
    if (!dropdownContainer && this.showDropdown) {
      this.showDropdown = false;
    }
  }
}
