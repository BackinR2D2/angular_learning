import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { CreateCustomerPayload, Customer, CustomerStatus } from '../models/customer.model';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private customers: Customer[] = [
    {
      id: 1,
      name: 'Ana Popescu',
      email: 'ana.popescu@example.com',
      company: 'Northstar Labs',
      status: 'active',
      createdAt: '2026-07-01',
    },
    {
      id: 2,
      name: 'Mihai Ionescu',
      email: 'mihai.ionescu@example.com',
      company: 'Blue River Software',
      status: 'lead',
      createdAt: '2026-07-03',
    },
    {
      id: 3,
      name: 'Elena Marin',
      email: 'elena.marin@example.com',
      company: 'Atlas Finance',
      status: 'inactive',
      createdAt: '2026-07-05',
    },
  ];

  getCustomers(): Observable<Customer[]> {
    return of([...this.customers]).pipe(delay(400));
  }

  getCustomerById(id: number): Observable<Customer | null> {
    const customer = this.customers.find((element) => element.id === id) ?? null;
    return of(customer).pipe(delay(200));
  }

  updateCustomerStatus(id: number, status: CustomerStatus): Observable<Customer> {
    this.customers = this.customers.map((customer) =>
      customer.id === id ? { ...customer, status } : customer,
    );

    const updatedCustomer = this.customers.find((customer) => customer.id === id);

    if (!updatedCustomer) {
      throw new Error('Customer not found');
    }

    return of(updatedCustomer).pipe(delay(250));
  }

  createCustomer(customer: CreateCustomerPayload): Observable<Customer> {
    const id = this.customers[this.customers.length - 1].id
      ? this.customers[this.customers.length - 1].id + 1
      : 1;
    const newCustomer = {
      ...customer,
      id,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    this.customers = [...this.customers, newCustomer];
    return of(newCustomer).pipe(delay(250));
  }
}
