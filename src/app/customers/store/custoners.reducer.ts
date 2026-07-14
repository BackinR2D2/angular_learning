import { createReducer, on } from '@ngrx/store';
import { Customer, CustomerStatusFilter } from '../models/customer.model';
import { CustomersActions } from './customers.actions';

export const customersFeatureKey = 'customers';

export type CustomersState = {
  customers: Customer[];
  selectedStatus: CustomerStatusFilter;
  searchTerm: string;
  loading: boolean;
  error: string | null;
};

export const initialCustomersState: CustomersState = {
  customers: [],
  selectedStatus: 'all',
  searchTerm: '',
  loading: false,
  error: null,
};

export const customersReducer = createReducer(
  initialCustomersState,

  on(CustomersActions.loadCustomers, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(CustomersActions.loadCustomersSuccess, (state, { customers }) => ({
    ...state,
    customers,
    loading: false,
  })),

  on(CustomersActions.loadCustomersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(CustomersActions.setStatusFilter, (state, { status }) => ({
    ...state,
    selectedStatus: status,
  })),

  on(CustomersActions.setSearchTerm, (state, { searchTerm }) => ({
    ...state,
    searchTerm,
  })),

  on(CustomersActions.updateCustomerStatusSuccess, (state, { id, status }) => ({
    ...state,
    customers: state.customers.map((customer) =>
      customer.id === id ? { ...customer, status } : customer,
    ),
  })),
);
