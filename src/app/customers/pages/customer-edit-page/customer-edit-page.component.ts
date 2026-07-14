import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map, switchMap, finalize } from 'rxjs';
import { UpdateCustomerPayload } from '../../models/customer.model';
import { CustomerService } from '../../services/customer.service';
import { AsyncPipe } from '@angular/common';
import { CustomerForm } from '../../components/customer-form/customer-form.component';

@Component({
  selector: 'app-customer-edit-page',
  imports: [AsyncPipe, CustomerForm, RouterLink],
  templateUrl: './customer-edit-page.component.html',
  styleUrl: './customer-edit-page.component.scss',
})
export class CustomerEditPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private customerService = inject(CustomerService);

  saving = signal(false);
  error = signal<string | null>(null);

  customer$ = this.route.paramMap.pipe(
    map((params) => params.get('id') ?? ''),
    switchMap((id) => this.customerService.getCustomerById(id)),
  );

  saveCustomer(payload: UpdateCustomerPayload) {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.error.set('Missing customer id.');
      return;
    }

    this.saving.set(true);
    this.error.set(null);

    this.customerService
      .updateCustomer(id, payload)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (customer) => {
          this.router.navigate(['/customers', customer.id]);
        },
        error: () => {
          this.error.set('Could not update customer.');
        },
      });
  }
}
