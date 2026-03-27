import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.html',
  styleUrls: ['./inventory.css'],
  imports: [CommonModule],
  standalone: true
})
export class InventoryComponent implements OnInit {
  inventory: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.get<any[]>('inventory').subscribe({
      next: (data) => this.inventory = data,
      error: (err) => console.error('Error loading inventory', err)
    });
  }
}
