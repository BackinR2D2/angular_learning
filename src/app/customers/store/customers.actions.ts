import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Customer, CustomerStatus, CustomerStatusFilter } from '../models/customer.model';

export const CustomersActions = createActionGroup({
  source: 'Customers',
  events: {
    'Load Customers': emptyProps(),
    'Load Customers Success': props<{ customers: Customer[] }>(),
    'Load Customers Failure': props<{ error: string }>(),

    'Set Status Filter': props<{ status: CustomerStatusFilter }>(),
    'Set Search Term': props<{ searchTerm: string }>(),

    'Update Customer Status Success': props<{
      id: string;
      status: CustomerStatus;
    }>(),
  },
});
