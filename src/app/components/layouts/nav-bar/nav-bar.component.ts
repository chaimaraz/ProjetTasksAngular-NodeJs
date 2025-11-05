import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {
  @Input() isLoggedIn: boolean = false;
  @Input() role: string = '';
  @Input() nom: string = '';
  @Input() prenom: string = ''; 
  @Output() logoutEvent = new EventEmitter<void>();
  @Output() redirectToNotifEvent = new EventEmitter<void>();
  @Output() redirectToDashboardEvent = new EventEmitter<void>();

  logout(): void {
    this.logoutEvent.emit();
  }
}