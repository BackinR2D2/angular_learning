import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Customer, CustomerStatus, CustomerStatusFilter } from '../../models/customer.model';
import { CustomerCard } from '../../components/customer-card/customer-card.component';
import { CustomerService } from '../../services/customer.service';
import { catchError, finalize, of } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customers-page',
  imports: [CustomerCard],
  templateUrl: './customers-page.component.html',
  styleUrl: './customers-page.component.scss',
})
export class CustomersPage implements OnInit {
  private router = inject(Router);

  ngOnInit(): void {
    this.loadCustomers();
  }
  private customerSerivce = inject(CustomerService);
  customers = signal<Customer[]>([]);

  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  searchTerm = signal<string>('');
  setSearchTerm(value: string) {
    this.searchTerm.set(value);
  }
  // handleSearchCustomer(value: string) {
  //   this.searchInp.set(value);
  //   this.customerSerivce.searchCustomerByInput(value).subscribe((customers) => {
  //     console.log(customers);

  //     this.customers.update((_) => [...customers]);
  //   });
  // }

  loadCustomers() {
    this.loading.set(true);
    this.error.set(null);
    this.customerSerivce
      .getCustomers()
      .pipe(
        catchError(() => {
          this.error.set('Could not load customers.');
          return of([]);
        }),
        finalize(() => {
          this.loading.set(false);
        }),
      )
      .subscribe((customers) => {
        this.customers.set(customers);
      });
  }

  selectedStatus = signal<CustomerStatusFilter>('all');

  totalCustomers = computed(() => this.customers().length);

  // filteredCustomers = computed(() => {
  //   const status = this.selectedStatus();

  //   if (status === 'all') {
  //     return this.customers();
  //   }

  //   return this.customers().filter((customer) => customer.status === status);
  // });

  filteredCustomers = computed(() => {
    const status = this.selectedStatus();
    const term = this.searchTerm().trim().toLowerCase();

    return this.customers().filter((customer) => {
      const matchesStatus = status === 'all' || customer.status === status;

      const matchesSearch =
        customer.name.toLowerCase().includes(term) ||
        customer.email.toLowerCase().includes(term) ||
        customer.company.toLowerCase().includes(term);

      return matchesStatus && matchesSearch;
    });
  });

  filteredCount = computed(() => this.filteredCustomers().length);

  setStatusFilter(status: any) {
    const selectedStatus = status?.value;
    this.selectedStatus.set(selectedStatus);
  }

  statuses = ['all', 'active', 'lead', 'inactive'];

  // updateCustomerStatus(event: { id: number; status: CustomerStatus }) {
  //   // this.customers.set(
  //   //   this.customers().map((customer) => {
  //   //     if (customer.id === event.id) {
  //   //       return {
  //   //         ...customer,
  //   //         status: event.status,
  //   //       };
  //   //     }
  //   //     return { ...customer };
  //   //   }),
  //   // );

  //   this.customers.update((customers) =>
  //     customers.map((customer) =>
  //       customer.id === event.id ? { ...customer, status: event.status } : customer,
  //     ),
  //   );
  // }

  updateCustomerStatus(event: { id: number; status: CustomerStatus }) {
    this.customerSerivce
      .updateCustomerStatus(event.id, event.status)
      .subscribe((updatedCustomer) => {
        this.customers.update((customers) =>
          customers.map((customer) =>
            customer.id === updatedCustomer.id ? updatedCustomer : customer,
          ),
        );
      });
  }

  redirectToNewCustomerPage() {
    this.router.navigate(['/customers', 'new']);
  }
}
