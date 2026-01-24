import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Customers } from './ui/customers/customers';
import { Products } from './ui/products/products';
import { AuthGuard} from './guards/auth-guard';
import { Orders } from './ui/orders/orders';
import { OrdersDetails } from './ui/orders-details/orders-details';

const routes: Routes = [
  {
    path: 'customer',
    component: Customers,
    canActivate: [AuthGuard],
    data: { role: 'USER' },
  },
  {
    path: 'product',
    component: Products,
    canActivate: [AuthGuard],
    data: { role: 'ADMIN' },
  },
  {
    path: 'order',
    component: Orders,
    canActivate: [AuthGuard],
    data: { role: 'USER' },
  },
  {
    path: 'order-details/:id',
    component: OrdersDetails,
    canActivate: [AuthGuard],
    data: { role: 'USER' },
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
