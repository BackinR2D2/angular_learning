import { Component, inject, signal } from '@angular/core';
import { CustomerForm } from '../../components/customer-form/customer-form.component';
import { Router, RouterLink } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { CreateCustomerPayload } from '../../models/customer.model';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-customer-create-page',
  imports: [CustomerForm, RouterLink],
  templateUrl: './customer-create-page.component.html',
  styleUrl: './customer-create-page.component.scss',
})
export class CustomerCreatePage {
  private customerService = inject(CustomerService);
  private router = inject(Router);

  saving = signal<boolean>(false);
  error = signal<string | null>(null);

  createCustomer(payload: CreateCustomerPayload) {
    this.saving.set(true);
    this.error.set(null);

    this.customerService
      .createCustomer(payload)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (customer) => {
          this.router.navigate(['/customers', customer.id]);
        },
        error: (error) => {
          this.error.set('Error');
        },
      });
  }
}
