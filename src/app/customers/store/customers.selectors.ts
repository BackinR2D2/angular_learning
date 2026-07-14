import { createFeatureSelector, createSelector } from '@ngrx/store';
import { customersFeatureKey, CustomersState } from './custoners.reducer';

export const selectCustomersState = createFeatureSelector<CustomersState>(customersFeatureKey);

export const selectAllCustomers = createSelector(selectCustomersState, (state) => state.customers);

export const selectSelectedStatus = createSelector(
  selectCustomersState,
  (state) => state.selectedStatus,
);

export const selectSearchTerm = createSelector(selectCustomersState, (state) => state.searchTerm);

export const selectCustomersLoading = createSelector(
  selectCustomersState,
  (state) => state.loading,
);

export const selectCustomersError = createSelector(selectCustomersState, (state) => state.error);

export const selectFilteredCustomers = createSelector(
  selectAllCustomers,
  selectSelectedStatus,
  selectSearchTerm,
  (customers, status, searchTerm) => {
    const term = searchTerm.trim().toLowerCase();

    return customers.filter((customer) => {
      const matchesStatus = status === 'all' || customer.status === status;

      const matchesSearch =
        customer.name.toLowerCase().includes(term) ||
        customer.email.toLowerCase().includes(term) ||
        customer.company.toLowerCase().includes(term);

      return matchesStatus && matchesSearch;
    });
  },
);

export const selectTotalCustomers = createSelector(
  selectAllCustomers,
  (customers) => customers.length,
);

export const selectFilteredCustomersCount = createSelector(
  selectFilteredCustomers,
  (customers) => customers.length,
);
