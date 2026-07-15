import { Routes } from '@angular/router';
import { CustomersPage } from './pages/customers-page/customers-page.component';
import { CustomerCreatePage } from './pages/customer-create-page/customer-create-page.component';
import { CustomerEditPage } from './pages/customer-edit-page/customer-edit-page.component';
import { CustomerDetailsPage } from './pages/customer-details-page/customer-details-page.component';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { CustomersEffects } from './store/customers.effects';
import { customersFeatureKey, customersReducer } from './store/customers.reducer';
import { customerExistsGuard } from './guards/customer-exists.guard';
import { customerResolver } from './resolvers/customer.resolver';

export const CUSTOMERS_ROUTES: Routes = [
  {
    path: '',
    providers: [
      provideState(customersFeatureKey, customersReducer),
      provideEffects(CustomersEffects),
    ],
    children: [
      {
        path: '',
        component: CustomersPage,
      },
      {
        path: 'new',
        component: CustomerCreatePage,
      },
      {
        path: ':id/edit',
        canActivate: [customerExistsGuard],
        resolve: {
          customer: customerResolver,
        },
        component: CustomerEditPage,
      },
      {
        path: ':id',
        canActivate: [customerExistsGuard],
        resolve: {
          customer: customerResolver,
        },
        component: CustomerDetailsPage,
      },
    ],
  },
];
