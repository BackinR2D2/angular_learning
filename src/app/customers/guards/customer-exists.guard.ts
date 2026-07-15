import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { CustomerService } from '../services/customer.service';

export const customerExistsGuard: CanActivateFn = (route) => {
  const customerService = inject(CustomerService);
  const router = inject(Router);

  const id = route.paramMap.get('id');

  if (!id) {
    return router.createUrlTree(['/customers']);
  }

  return customerService.getCustomerById(id).pipe(
    map(() => true),
    catchError(() => of(router.createUrlTree(['/customers']))),
  );
};
