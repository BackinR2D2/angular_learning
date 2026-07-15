import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CreateTicketPayload, Ticket } from '../models/ticket.model';

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/tickets`;

  getTickets() {
    return this.http.get<Ticket[]>(this.apiUrl);
  }

  createTicket(payload: CreateTicketPayload) {
    const newTicket = {
      ...payload,
      status: 'open' as const,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    return this.http.post<Ticket>(this.apiUrl, newTicket);
  }

  handleDeleteTicket(id: string) {
    return this.http.delete<Ticket>(`${this.apiUrl}/${id}`);
  }
}
