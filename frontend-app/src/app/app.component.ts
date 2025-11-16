import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">Gestion des Conférences</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item" *ngIf="!isLoggedIn">
              <a class="nav-link" href="#" (click)="login($event)">Se connecter</a>
            </li>
            <li class="nav-item" *ngIf="isLoggedIn">
              <span class="navbar-text text-white me-3">{{ username }}</span>
            </li>
            <li class="nav-item" *ngIf="isLoggedIn">
              <a class="nav-link" href="#" (click)="logout($event)">Se déconnecter</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <div class="container" *ngIf="isLoggedIn">
      <ul class="nav nav-tabs">
        <li class="nav-item">
          <a class="nav-link" routerLink="/keynotes" routerLinkActive="active">Keynotes</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" routerLink="/conferences" routerLinkActive="active">Conférences</a>
        </li>
      </ul>
      
      <div class="mt-4">
        <router-outlet></router-outlet>
      </div>
    </div>

    <div class="container text-center mt-5" *ngIf="!isLoggedIn">
      <h2>Bienvenue</h2>
      <p>Veuillez vous connecter pour accéder à l'application.</p>
      <button class="btn btn-primary" (click)="login($event)">Se connecter</button>
    </div>
  `
})
export class AppComponent implements OnInit {
  isLoggedIn = false;
  username = '';

  constructor(private keycloak: KeycloakService) {}

  async ngOnInit() {
    this.isLoggedIn = await this.keycloak.isLoggedIn();
    if (this.isLoggedIn) {
      const userProfile = await this.keycloak.loadUserProfile();
      this.username = userProfile.username || 'User';
    }
  }

  login(event: Event) {
    event.preventDefault();
    this.keycloak.login();
  }

  logout(event: Event) {
    event.preventDefault();
    this.keycloak.logout();
  }
}
