import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { TicketPriority } from '../../models/ticket.model';
import { TicketService } from '../../services/ticket.service';

const noWhitespaceValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = String(control.value ?? '');

  return value.trim().length > 0 ? null : { whitespace: true };
};

@Component({
  selector: 'app-new-ticket-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './new-ticket-page.component.html',
  styleUrl: './new-ticket-page.component.scss',
})
export class NewTicketPage {
  private fb = inject(FormBuilder).nonNullable;
  private router = inject(Router);
  private ticketService = inject(TicketService);

  saving = signal(false);
  error = signal<string | null>(null);

  priorities: TicketPriority[] = ['low', 'medium', 'high'];

  ticketForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3), noWhitespaceValidator]],
    customerName: ['', [Validators.required, noWhitespaceValidator]],
    priority: ['medium' as TicketPriority, [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(10), noWhitespaceValidator]],
  });

  get title() {
    return this.ticketForm.controls.title;
  }

  get customerName() {
    return this.ticketForm.controls.customerName;
  }

  get description() {
    return this.ticketForm.controls.description;
  }

  fillExample() {
    this.ticketForm.patchValue({
      title: 'Login issue',
      customerName: 'Mihai Ionescu',
      priority: 'high',
      description: 'Customer cannot access the dashboard after login.',
    });
  }

  resetForm() {
    this.error.set(null);
    this.ticketForm.reset({
      title: '',
      customerName: '',
      priority: 'medium',
      description: '',
    });
  }

  onSubmit() {
    if (this.ticketForm.invalid) {
      this.ticketForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.error.set(null);
    this.ticketForm.disable();

    this.ticketService
      .createTicket(this.ticketForm.getRawValue())
      .pipe(
        finalize(() => {
          this.saving.set(false);
          this.ticketForm.enable();
        }),
      )
      .subscribe({
        next: () => {
          this.router.navigate(['/tickets']);
        },
        error: () => {
          this.error.set('Could not create ticket.');
        },
      });
  }
}
