import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-orders-details',
  standalone: false,
  templateUrl: './orders-details.html',
  styleUrl: './orders-details.css',
})
export class OrdersDetails implements OnInit{
  private orderId!:string;
  public orderDetails:any;
  constructor(private route:ActivatedRoute, private http:HttpClient){}
  ngOnInit(): void {
    this.orderId=this.route.snapshot.params['id'];
    this.http.get('http://localhost:8888/api/orders/'+this.orderId).subscribe({
      next:(data)=>{
        this.orderDetails=data;
      },
      error:(errors)=>{
        console.log(errors);
      }
    })
  }

}
