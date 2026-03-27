import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-customers',
  templateUrl: './customers.html',
  styleUrls: ['./customers.css'],
  imports: [CommonModule],
  standalone: true
})
export class CustomersComponent implements OnInit {
  customers: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.get<any[]>('customers').subscribe({
      next: (data: any) => {
        this.customers = data._embedded?.customers || data;
        console.log('Customers loaded:', this.customers);
      },
      error: (err) => console.error('Error loading customers', err)
    });
  }
}
