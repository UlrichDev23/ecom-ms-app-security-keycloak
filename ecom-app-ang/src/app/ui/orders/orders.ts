import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-orders',
  standalone: false,
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit {
  public orders: any;
  constructor(private http: HttpClient, private router:Router) {}

  ngOnInit() {
    this.http.get('http://localhost:8888/api/orders').subscribe({
      next: (value) => {
        this.orders = value;
      },
      error: (errors) => {
        console.log(errors);
      },
    });
  }

  getOrders(o:any){
    this.router.navigateByUrl("/order-details/"+o.id)
  }
}
