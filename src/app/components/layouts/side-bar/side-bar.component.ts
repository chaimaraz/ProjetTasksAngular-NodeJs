import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-side-bar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.css'
})
export class SideBarComponent {
 
  @Input() isLoggedIn: boolean = false;
  @Input() role: string = '';
  @Output() logoutEvent = new EventEmitter<void>();
  @Output() redirectToDashboardEvent = new EventEmitter<void>();

  logout(): void {
    this.logoutEvent.emit();
  }
}
