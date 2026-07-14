import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateCustomerPayload, Customer, CustomerStatus } from '../../models/customer.model';

@Component({
  selector: 'app-customer-form',
  imports: [ReactiveFormsModule],
  templateUrl: './customer-form.component.html',
  styleUrl: './customer-form.component.scss',
})
export class CustomerForm {
  private fb = inject(FormBuilder).nonNullable;

  saved = output<CreateCustomerPayload>();

  initialValue = input<Customer | null>(null);

  customerForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    company: ['', [Validators.required]],
    status: ['lead' as const, [Validators.required]],
    createdAt: ['', [Validators.required]],
  });

  constructor() {
    effect(() => {
      const customer = this.initialValue();

      if (!customer) {
        return;
      }

      this.customerForm.patchValue({
        name: customer.name,
        email: customer.email,
        company: customer.company,
        status: customer.status as any,
        createdAt: customer.createdAt,
      });
    });
  }

  get name() {
    return this.customerForm.controls.name;
  }

  get email() {
    return this.customerForm.controls.email;
  }

  get company() {
    return this.customerForm.controls.company;
  }

  get createdAt() {
    return this.customerForm.controls.createdAt;
  }

  onSubmit() {
    if (this.customerForm.invalid) {
      this.customerForm.markAllAsTouched();
      return;
    }
    this.saved.emit(this.customerForm.getRawValue());
  }
}
