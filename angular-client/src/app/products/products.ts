import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
  imports: [CommonModule],
  standalone: true
})
export class ProductsComponent implements OnInit {
  products: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.get<any[]>('products').subscribe({
      next: (data: any) => {
        this.products = data._embedded?.products || data;
        console.log('Products loaded:', this.products);
      },
      error: (err) => console.error('Error loading products', err)
    });
  }
}
