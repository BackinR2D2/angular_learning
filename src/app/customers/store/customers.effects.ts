import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, concatMap, exhaustMap, map, mergeMap, of, tap } from 'rxjs';
import { CustomerService } from '../services/customer.service';
import { CustomersActions } from './customers.actions';

@Injectable()
export class CustomersEffects {
  private actions$ = inject(Actions);
  private router = inject(Router);
  private customerService = inject(CustomerService);

  loadCustomers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CustomersActions.loadCustomers),
      exhaustMap(() =>
        this.customerService.getCustomers().pipe(
          map((customers) => CustomersActions.loadCustomersSuccess({ customers })),
          catchError(() =>
            of(
              CustomersActions.loadCustomersFailure({
                error: 'Could not load customers.',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  createCustomer$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CustomersActions.createCustomer),
      concatMap(({ payload }) =>
        this.customerService.createCustomer(payload).pipe(
          map((customer) => CustomersActions.createCustomerSuccess({ customer })),
          catchError(() =>
            of(
              CustomersActions.createCustomerFailure({
                error: 'Could not create customer.',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  updateCustomer$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CustomersActions.updateCustomer),
      concatMap(({ id, payload }) =>
        this.customerService.updateCustomer(id, payload).pipe(
          map((customer) => CustomersActions.updateCustomerSuccess({ customer })),
          catchError(() =>
            of(
              CustomersActions.updateCustomerFailure({
                error: 'Could not update customer.',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  updateCustomerStatus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CustomersActions.updateCustomerStatus),
      mergeMap(({ id, status }) =>
        this.customerService.updateCustomerStatus(id, status).pipe(
          map((customer) => CustomersActions.updateCustomerStatusSuccess({ customer })),
          catchError(() =>
            of(
              CustomersActions.updateCustomerStatusFailure({
                error: 'Could not update customer status.',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  deleteCustomer$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CustomersActions.deleteCustomer),
      mergeMap(({ id }) =>
        this.customerService.deleteCustomer(id).pipe(
          map(() => CustomersActions.deleteCustomerSuccess({ id })),
          catchError(() =>
            of(
              CustomersActions.deleteCustomerFailure({
                error: 'Could not delete customer.',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  navigateAfterCreate$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(CustomersActions.createCustomerSuccess),
        tap(({ customer }) => {
          this.router.navigate(['/customers', customer.id]);
        }),
      ),
    { dispatch: false },
  );

  navigateAfterUpdate$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(CustomersActions.updateCustomerSuccess),
        tap(({ customer }) => {
          this.router.navigate(['/customers', customer.id]);
        }),
      ),
    { dispatch: false },
  );

  navigateAfterDelete$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(CustomersActions.deleteCustomerSuccess),
        tap(() => {
          this.router.navigate(['/customers']);
        }),
      ),
    { dispatch: false },
  );
}
