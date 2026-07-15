import { createActionGroup, emptyProps, props } from '@ngrx/store';
import {
  CreateCustomerPayload,
  Customer,
  CustomerStatus,
  CustomerStatusFilter,
  UpdateCustomerPayload,
} from '../models/customer.model';

export const CustomersActions = createActionGroup({
  source: 'Customers',
  events: {
    'Load Customers': emptyProps(),
    'Load Customers Success': props<{ customers: Customer[] }>(),
    'Load Customers Failure': props<{ error: string }>(),

    'Set Status Filter': props<{ status: CustomerStatusFilter }>(),
    'Set Search Term': props<{ searchTerm: string }>(),

    'Create Customer': props<{ payload: CreateCustomerPayload }>(),
    'Create Customer Success': props<{ customer: Customer }>(),
    'Create Customer Failure': props<{ error: string }>(),

    'Update Customer': props<{ id: string; payload: UpdateCustomerPayload }>(),
    'Update Customer Success': props<{ customer: Customer }>(),
    'Update Customer Failure': props<{ error: string }>(),

    'Update Customer Status': props<{ id: string; status: CustomerStatus }>(),
    'Update Customer Status Success': props<{ customer: Customer }>(),
    'Update Customer Status Failure': props<{ error: string }>(),

    'Delete Customer': props<{ id: string }>(),
    'Delete Customer Success': props<{ id: string }>(),
    'Delete Customer Failure': props<{ error: string }>(),
  },
});
