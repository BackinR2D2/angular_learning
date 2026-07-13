import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateCustomerPayload } from '../../models/customer.model';

@Component({
  selector: 'app-customer-form',
  imports: [ReactiveFormsModule],
  templateUrl: './customer-form.component.html',
  styleUrl: './customer-form.component.scss',
})
export class CustomerForm {
  private fb = inject(FormBuilder).nonNullable;

  saved = output<CreateCustomerPayload>();

  customerForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    company: ['', [Validators.required]],
    status: ['lead' as const, [Validators.required]],
  });

  get name() {
    return this.customerForm.controls.name;
  }

  get email() {
    return this.customerForm.controls.email;
  }

  get company() {
    return this.customerForm.controls.company;
  }

  onSubmit() {
    if (this.customerForm.invalid) {
      this.customerForm.markAllAsTouched();
      return;
    }
    this.saved.emit(this.customerForm.getRawValue());
  }
}
