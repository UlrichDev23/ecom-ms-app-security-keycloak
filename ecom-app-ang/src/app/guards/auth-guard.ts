import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private keycloak: KeycloakService,
    private router: Router
  ) {}

  async canActivate(route: ActivatedRouteSnapshot): Promise<boolean> {

    const requiredRole = route.data['role'];

    if (!requiredRole) {
      return false;
    }

    const isLoggedIn = await this.keycloak.isLoggedIn();
    if (!isLoggedIn) {
      await this.keycloak.login();
      return false;
    }

    const userRoles = this.keycloak.getUserRoles(true);

    if (userRoles.includes(requiredRole)) {
      return true;
    }

    this.router.navigate(['/forbidden']);
    return false;
  }
}
