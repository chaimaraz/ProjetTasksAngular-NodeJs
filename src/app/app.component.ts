import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';
import { CommonModule } from '@angular/common';
import { NavBarComponent } from "./components/layouts/nav-bar/nav-bar.component";
import { SideBarComponent } from "./components/layouts/side-bar/side-bar.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, RouterModule, NavBarComponent, SideBarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'ProjetNodeJsFront';
  isLoggedIn = false;
  isLoading = false;
  role: string = '';
  nom: string = '';
  prenom: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.checkLoginStatus();
    this.isLoggedIn = this.authService.isLoggedIn();
       
    this.authService.currentUser$.subscribe(user => {
      this.isLoggedIn = !!user;
      
      if (this.isLoggedIn) {
        this.role = this.authService.getUserRole();
        this.nom = this.authService.getUserLastName();
        this.prenom = this.authService.getUserFirstName();
              } else {
      }
    });

  }

  checkLoginStatus(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
    
    this.authService.currentUser$.subscribe(user => {
      this.isLoggedIn = !!user;
      this.role = this.authService.getUserRole();
      this.nom = this.authService.getUserLastName();
      this.prenom = this.authService.getUserFirstName();
    });
  }

  logout(): void {
    this.authService.logout();
    
  }
}