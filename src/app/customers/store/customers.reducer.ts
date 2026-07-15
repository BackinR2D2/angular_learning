import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { createReducer, on } from '@ngrx/store';
import { Customer, CustomerStatusFilter } from '../models/customer.model';
import { CustomersActions } from './customers.actions';

export const customersFeatureKey = 'customers';

export const customersAdapter = createEntityAdapter<Customer>({
  selectId: (customer) => customer.id,
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

export type CustomersState = EntityState<Customer> & {
  selectedStatus: CustomerStatusFilter;
  searchTerm: string;
  loading: boolean;
  error: string | null;
};

export const initialCustomersState: CustomersState = customersAdapter.getInitialState({
  selectedStatus: 'all',
  searchTerm: '',
  loading: false,
  error: null,
});

export const customersReducer = createReducer(
  initialCustomersState,

  on(
    CustomersActions.loadCustomers,
    CustomersActions.createCustomer,
    CustomersActions.updateCustomer,
    CustomersActions.updateCustomerStatus,
    CustomersActions.deleteCustomer,
    (state) => ({
      ...state,
      loading: true,
      error: null,
    }),
  ),

  on(CustomersActions.loadCustomersSuccess, (state, { customers }) =>
    customersAdapter.setAll(customers, {
      ...state,
      loading: false,
      error: null,
    }),
  ),

  on(CustomersActions.createCustomerSuccess, (state, { customer }) =>
    customersAdapter.addOne(customer, {
      ...state,
      loading: false,
      error: null,
    }),
  ),

  on(
    CustomersActions.updateCustomerSuccess,
    CustomersActions.updateCustomerStatusSuccess,
    (state, { customer }) =>
      customersAdapter.upsertOne(customer, {
        ...state,
        loading: false,
        error: null,
      }),
  ),

  on(CustomersActions.deleteCustomerSuccess, (state, { id }) =>
    customersAdapter.removeOne(id, {
      ...state,
      loading: false,
      error: null,
    }),
  ),

  on(
    CustomersActions.loadCustomersFailure,
    CustomersActions.createCustomerFailure,
    CustomersActions.updateCustomerFailure,
    CustomersActions.updateCustomerStatusFailure,
    CustomersActions.deleteCustomerFailure,
    (state, { error }) => ({
      ...state,
      loading: false,
      error,
    }),
  ),

  on(CustomersActions.setStatusFilter, (state, { status }) => ({
    ...state,
    selectedStatus: status,
  })),

  on(CustomersActions.setSearchTerm, (state, { searchTerm }) => ({
    ...state,
    searchTerm,
  })),
);
