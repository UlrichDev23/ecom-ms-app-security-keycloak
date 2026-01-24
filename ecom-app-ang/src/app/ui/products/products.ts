import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit{
  products:any;
  constructor(private http:HttpClient){}
  ngOnInit(): void {
    this.http.get("http://localhost:8087/api/product").subscribe({
      next:(data)=>{
        this.products=data;
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

}
