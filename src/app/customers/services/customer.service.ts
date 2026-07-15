import { inject, Injectable } from '@angular/core';
import {
  CreateCustomerPayload,
  Customer,
  CustomerStatus,
  UpdateCustomerPayload,
} from '../models/customer.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/customers`;
  private customers: Customer[] = [
    {
      id: '1',
      name: 'Ana Popescu',
      email: 'ana.popescu@example.com',
      company: 'Northstar Labs',
      status: 'active',
      createdAt: '2026-07-01',
    },
    {
      id: '2',
      name: 'Mihai Ionescu',
      email: 'mihai.ionescu@example.com',
      company: 'Blue River Software',
      status: 'lead',
      createdAt: '2026-07-03',
    },
    {
      id: '3',
      name: 'Elena Marin',
      email: 'elena.marin@example.com',
      company: 'Atlas Finance',
      status: 'inactive',
      createdAt: '2026-07-05',
    },
  ];

  getCustomers() {
    return this.http.get<Customer[]>(this.apiUrl);
  }

  getCustomerById(id: string) {
    return this.http.get<Customer>(`${this.apiUrl}/${id}`);
  }

  createCustomer(payload: CreateCustomerPayload) {
    return this.http.post<Customer>(this.apiUrl, payload);
  }

  updateCustomerStatus(id: string, status: CustomerStatus) {
    return this.http.patch<Customer>(`${this.apiUrl}/${id}`, { status });
  }

  updateCustomer(id: string, payload: UpdateCustomerPayload) {
    return this.http.patch<Customer>(`${this.apiUrl}/${id}`, payload);
  }

  deleteCustomer(id: string) {
    return this.http.delete<Customer>(`${this.apiUrl}/${id}`);
  }

  // getCustomers(): Observable<Customer[]> {
  //   return of([...this.customers]).pipe(delay(400));
  // }

  // getCustomerById(id: number): Observable<Customer | null> {
  //   const customer = this.customers.find((element) => element.id === id) ?? null;
  //   return of(customer).pipe(delay(200));
  // }

  // updateCustomerStatus(id: string, status: CustomerStatus): Observable<Customer> {
  //   this.customers = this.customers.map((customer) =>
  //     customer.id === id ? { ...customer, status } : customer,
  //   );

  //   const updatedCustomer = this.customers.find((customer) => customer.id === id);

  //   if (!updatedCustomer) {
  //     throw new Error('Customer not found');
  //   }

  //   return of(updatedCustomer).pipe(delay(250));
  // }

  // createCustomer(customer: CreateCustomerPayload): Observable<Customer> {
  //   const id = this.customers[this.customers.length - 1].id
  //     ? this.customers[this.customers.length - 1].id + 1
  //     : 1;
  //   const newCustomer = {
  //     ...customer,
  //     id,
  //     createdAt: new Date().toISOString().slice(0, 10),
  //   };
  //   this.customers = [...this.customers, newCustomer];
  //   return of(newCustomer).pipe(delay(250));
  // }
}
