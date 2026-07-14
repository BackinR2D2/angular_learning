import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { CustomerCard } from '../../components/customer-card/customer-card.component';
import { CustomerStatus, CustomerStatusFilter } from '../../models/customer.model';
import { CustomerService } from '../../services/customer.service';
import { CustomersActions } from '../../store/customers.actions';
import {
  selectCustomersError,
  selectCustomersLoading,
  selectFilteredCustomers,
  selectFilteredCustomersCount,
  selectSearchTerm,
  selectSelectedStatus,
  selectTotalCustomers,
} from '../../store/customers.selectors';

@Component({
  selector: 'app-customers-page',
  imports: [CustomerCard],
  templateUrl: './customers-page.component.html',
  styleUrl: './customers-page.component.scss',
})
export class CustomersPage implements OnInit {
  private router = inject(Router);
  private store = inject(Store);
  private customerSerivce = inject(CustomerService);

  // ---------------------------------------------------------------------------
  // Varianta curenta: NgRx Store
  // ---------------------------------------------------------------------------
  // Store-ul devine sursa pentru customers, filter/search, loading si error.
  // `selectSignal(...)` citeste un selector NgRx ca signal Angular, deci in
  // template putem pastra aceeasi ergonomie: `loading()`, `searchTerm()`,
  // `filteredCustomers()` etc.
  filteredCustomers = this.store.selectSignal(selectFilteredCustomers);
  loading = this.store.selectSignal(selectCustomersLoading);
  error = this.store.selectSignal(selectCustomersError);
  totalCustomers = this.store.selectSignal(selectTotalCustomers);
  filteredCount = this.store.selectSignal(selectFilteredCustomersCount);
  selectedStatus = this.store.selectSignal(selectSelectedStatus);
  searchTerm = this.store.selectSignal(selectSearchTerm);

  statuses: CustomerStatusFilter[] = ['all', 'active', 'lead', 'inactive'];

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers() {
    // Pas intermediar inainte de NgRx Effects:
    // componenta inca apeleaza service-ul, dar nu mai tine rezultatul local.
    // Rezultatul ajunge in Store prin actions, iar UI-ul citeste prin selectors.
    this.store.dispatch(CustomersActions.loadCustomers());

    this.customerSerivce.getCustomers().subscribe({
      next: (customers) => {
        this.store.dispatch(CustomersActions.loadCustomersSuccess({ customers }));
      },
      error: () => {
        this.store.dispatch(
          CustomersActions.loadCustomersFailure({
            error: 'Could not load customers.',
          }),
        );
      },
    });
  }

  setSearchTerm(value: string) {
    this.store.dispatch(CustomersActions.setSearchTerm({ searchTerm: value }));
  }

  setStatusFilter(target: EventTarget | null) {
    const selectedStatus = (target as HTMLSelectElement | null)?.value as
      | CustomerStatusFilter
      | undefined;

    this.store.dispatch(CustomersActions.setStatusFilter({ status: selectedStatus ?? 'all' }));
  }

  updateCustomerStatus(event: { id: string; status: CustomerStatus }) {
    this.customerSerivce.updateCustomerStatus(event.id, event.status).subscribe({
      next: () => {
        this.store.dispatch(CustomersActions.updateCustomerStatusSuccess(event));
      },
      error: () => {
        this.store.dispatch(
          CustomersActions.loadCustomersFailure({
            error: 'Could not update customer status.',
          }),
        );
      },
    });
  }

  redirectToNewCustomerPage() {
    this.router.navigate(['/customers', 'new']);
  }

  // ---------------------------------------------------------------------------
  // Varianta anterioara: state local cu signals in componenta
  // ---------------------------------------------------------------------------
  // Am pastrat-o aici ca referinta de invatare.
  //
  // Diferenta principala:
  // - aici componenta era sursa pentru customers/search/filter/loading/error
  // - in varianta NgRx, Store-ul este sursa pentru aceste valori
  //
  // import { Component, computed, inject, OnInit, signal } from '@angular/core';
  // import { catchError, finalize, of } from 'rxjs';
  // import { Customer, CustomerStatus, CustomerStatusFilter } from '../../models/customer.model';
  //
  // customers = signal<Customer[]>([]);
  // loading = signal<boolean>(false);
  // error = signal<string | null>(null);
  //
  // searchTerm = signal<string>('');
  // selectedStatus = signal<CustomerStatusFilter>('all');
  // statuses: CustomerStatusFilter[] = ['all', 'active', 'lead', 'inactive'];
  //
  // setSearchTerm(value: string) {
  //   this.searchTerm.set(value);
  // }
  //
  // loadCustomers() {
  //   this.loading.set(true);
  //   this.error.set(null);
  //
  //   this.customerSerivce
  //     .getCustomers()
  //     .pipe(
  //       catchError(() => {
  //         this.error.set('Could not load customers.');
  //         return of([]);
  //       }),
  //       finalize(() => {
  //         this.loading.set(false);
  //       }),
  //     )
  //     .subscribe((customers) => {
  //       this.customers.set(customers);
  //     });
  // }
  //
  // totalCustomers = computed(() => this.customers().length);
  //
  // filteredCustomers = computed(() => {
  //   const status = this.selectedStatus();
  //   const term = this.searchTerm().trim().toLowerCase();
  //
  //   return this.customers().filter((customer) => {
  //     const matchesStatus = status === 'all' || customer.status === status;
  //
  //     const matchesSearch =
  //       customer.name.toLowerCase().includes(term) ||
  //       customer.email.toLowerCase().includes(term) ||
  //       customer.company.toLowerCase().includes(term);
  //
  //     return matchesStatus && matchesSearch;
  //   });
  // });
  //
  // filteredCount = computed(() => this.filteredCustomers().length);
  //
  // setStatusFilter(target: EventTarget | null) {
  //   const selectedStatus = (target as HTMLSelectElement | null)?.value as
  //     | CustomerStatusFilter
  //     | undefined;
  //
  //   this.selectedStatus.set(selectedStatus ?? 'all');
  // }
  //
  // updateCustomerStatus(event: { id: string; status: CustomerStatus }) {
  //   this.customerSerivce
  //     .updateCustomerStatus(event.id, event.status)
  //     .subscribe((updatedCustomer) => {
  //       this.customers.update((customers) =>
  //         customers.map((customer) =>
  //           customer.id === updatedCustomer.id ? updatedCustomer : customer,
  //         ),
  //       );
  //     });
  // }
}
