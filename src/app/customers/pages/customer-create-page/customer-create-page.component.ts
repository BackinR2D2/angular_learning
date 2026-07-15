import { Component, inject } from '@angular/core';
import { CustomerForm } from '../../components/customer-form/customer-form.component';
import { RouterLink } from '@angular/router';
import { CreateCustomerPayload } from '../../models/customer.model';
import { Store } from '@ngrx/store';
import { CustomersActions } from '../../store/customers.actions';
import { selectCustomersError, selectCustomersLoading } from '../../store/customers.selectors';

@Component({
  selector: 'app-customer-create-page',
  imports: [CustomerForm, RouterLink],
  templateUrl: './customer-create-page.component.html',
  styleUrl: './customer-create-page.component.scss',
})
export class CustomerCreatePage {
  private store = inject(Store);

  saving = this.store.selectSignal(selectCustomersLoading);
  error = this.store.selectSignal(selectCustomersError);

  createCustomer(payload: CreateCustomerPayload) {
    this.store.dispatch(CustomersActions.createCustomer({ payload }));
  }
}
