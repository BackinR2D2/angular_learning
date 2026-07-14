import { Component, input, output } from '@angular/core';
import { Customer, CustomerStatus } from '../../models/customer.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-customer-card',
  imports: [RouterLink],
  templateUrl: './customer-card.component.html',
  styleUrl: './customer-card.component.scss',
})
export class CustomerCard {
  customer = input.required<Customer>();
  statusChanged = output<{ id: string; status: CustomerStatus }>();

  toggleStatus() {
    const customer = this.customer();
    this.statusChanged.emit({
      id: customer.id,
      status: customer.status === 'active' ? 'inactive' : 'active',
    });
  }
}
