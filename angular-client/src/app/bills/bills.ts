import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-bills',
  templateUrl: './bills.html',
  styleUrls: ['./bills.css'],
  imports: [CommonModule],
  standalone: true
})
export class BillsComponent implements OnInit {
  bills: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.get<any[]>('bills').subscribe({
      next: (data) => this.bills = data,
      error: (err) => console.error('Error loading bills', err)
    });
  }
}
