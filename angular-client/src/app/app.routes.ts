import { Routes } from '@angular/router';
import { ProductsComponent } from './products/products';
import { CustomersComponent } from './customers/customers';
import { BillsComponent } from './bills/bills';
import { InventoryComponent } from './inventory/inventory';

export const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  { path: 'products', component: ProductsComponent },
  { path: 'customers', component: CustomersComponent },
  { path: 'bills', component: BillsComponent },
  { path: 'inventory', component: InventoryComponent }
];
