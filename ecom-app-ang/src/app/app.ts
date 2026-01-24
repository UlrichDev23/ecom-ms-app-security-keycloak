import { Component, OnInit, signal } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { KeycloakProfile } from 'keycloak-js';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('ecom-app-ang');
  public profile!: KeycloakProfile;

  constructor(public keycloackService:KeycloakService){}

  async ngOnInit(){
    const loggedIn = await this.keycloackService.isLoggedIn();
    
    if (loggedIn) {
      try {
        this.profile = await this.keycloackService.loadUserProfile();
      } catch (error) {
        console.error('Erreur lors du chargement du profil', error);
      }
    }
  }
  

async handleLogin(){
    await this.keycloackService.login({
      redirectUri:window.location.origin
    })
  }

  handleLogout(){
    this.keycloackService.logout(window.location.origin);
  }
}
