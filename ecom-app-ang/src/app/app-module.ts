import { APP_INITIALIZER, NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Customers } from './ui/customers/customers';
import { Products } from './ui/products/products';
import { HttpClientModule } from '@angular/common/http';
import { KeycloakAngularModule, KeycloakService } from 'keycloak-angular';
import { Orders } from './ui/orders/orders';
import { OrdersDetails } from './ui/orders-details/orders-details';

export function initializeKeycloak(keycloak: KeycloakService) {
  return () =>
    keycloak.init({
      config: {
        url: 'http://localhost:8080',
        realm: 'bdcc-realm',
        clientId: 'ecom-client-ang'
      },
      initOptions: {
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html'
      }
    });
}

@NgModule({
  declarations: [
    App,
    Customers,
    Products,
    Orders,
    OrdersDetails
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    KeycloakAngularModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    {
      provide:APP_INITIALIZER,
      useFactory:initializeKeycloak,
      multi:true,
      deps: [KeycloakService]
    }

  ],
  bootstrap: [App]
})
export class AppModule { }
