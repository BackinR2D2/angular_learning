import { Routes } from '@angular/router';
import { CustomersPage } from './customers/pages/customers-page/customers-page.component';
import { CustomerDetailsPage } from './customers/pages/customer-details-page/customer-details-page.component';
import { CustomerCreatePage } from './customers/pages/customer-create-page/customer-create-page.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'customers',
    pathMatch: 'full',
  },
  {
    path: 'customers',
    component: CustomersPage,
  },
  {
    path: 'customers/new',
    component: CustomerCreatePage,
  },
  {
    path: 'customers/:id',
    component: CustomerDetailsPage,
  },
];
