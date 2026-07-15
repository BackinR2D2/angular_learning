import { Routes } from '@angular/router';
import { NewTicketPage } from './pages/new-ticket-page/new-ticket-page.component';
import { TicketsPage } from './pages/tickets-page/tickets-page.component';

export const TICKETS_ROUTES: Routes = [
  {
    path: '',
    component: TicketsPage,
  },
  {
    path: 'new',
    component: NewTicketPage,
  },
];
