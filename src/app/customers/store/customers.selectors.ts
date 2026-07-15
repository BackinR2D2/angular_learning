import { createFeatureSelector, createSelector } from '@ngrx/store';
import { customersAdapter, customersFeatureKey, CustomersState } from './customers.reducer';

export const selectCustomersState = createFeatureSelector<CustomersState>(customersFeatureKey);

const { selectAll, selectEntities, selectTotal } = customersAdapter.getSelectors();

export const selectAllCustomers = createSelector(selectCustomersState, selectAll);

export const selectCustomerEntities = createSelector(selectCustomersState, selectEntities);

export const selectCustomerById = (id: string) =>
  createSelector(selectCustomerEntities, (entities) => entities[id]);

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

export const selectTotalCustomers = createSelector(selectCustomersState, selectTotal);

export const selectFilteredCustomersCount = createSelector(
  selectFilteredCustomers,
  (customers) => customers.length,
);
