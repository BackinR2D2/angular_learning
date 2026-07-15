import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Customer } from '../models/customer.model';
import { CustomerService } from '../services/customer.service';

export const customerResolver: ResolveFn<Customer> = (route) => {
  const customerService = inject(CustomerService);
  const id = route.paramMap.get('id') ?? '';

  return customerService.getCustomerById(id);
};
