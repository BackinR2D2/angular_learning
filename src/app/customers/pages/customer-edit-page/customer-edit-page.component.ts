import { Component, computed, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { UpdateCustomerPayload } from '../../models/customer.model';
import { CustomerForm } from '../../components/customer-form/customer-form.component';
import { Store } from '@ngrx/store';
import { CustomersActions } from '../../store/customers.actions';
import { selectCustomersError, selectCustomersLoading } from '../../store/customers.selectors';

@Component({
  selector: 'app-customer-edit-page',
  imports: [AsyncPipe, CustomerForm, RouterLink],
  templateUrl: './customer-edit-page.component.html',
  styleUrl: './customer-edit-page.component.scss',
})
export class CustomerEditPage {
  private route = inject(ActivatedRoute);
  private store = inject(Store);

  private localError = signal<string | null>(null);
  private requestError = this.store.selectSignal(selectCustomersError);

  saving = this.store.selectSignal(selectCustomersLoading);
  error = computed(() => this.localError() ?? this.requestError());

  customer$ = this.route.data.pipe(map((data) => data['customer']));

  saveCustomer(payload: UpdateCustomerPayload) {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.localError.set('Missing customer id.');
      return;
    }

    this.localError.set(null);
    this.store.dispatch(CustomersActions.updateCustomer({ id, payload }));
  }
}
