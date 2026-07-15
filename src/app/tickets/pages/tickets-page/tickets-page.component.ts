import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Ticket } from '../../models/ticket.model';
import { TicketPriorityLabelPipe } from '../../pipes/ticket-priority-label.pipe';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-tickets-page',
  imports: [RouterLink, TicketPriorityLabelPipe],
  templateUrl: './tickets-page.component.html',
  styleUrl: './tickets-page.component.scss',
})
export class TicketsPage implements OnInit {
  private ticketService = inject(TicketService);

  tickets = signal<Ticket[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  openTicketsCount = computed(
    () => this.tickets().filter((ticket) => ticket.status === 'open').length,
  );

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets() {
    this.loading.set(true);
    this.error.set(null);

    this.ticketService
      .getTickets()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (tickets) => {
          this.tickets.set(tickets);
        },
        error: () => {
          this.error.set('Could not load tickets.');
        },
      });
  }

  deleteTicket(id: string) {
    if (!id) {
      return;
    }
    this.ticketService.handleDeleteTicket(id).subscribe({
      next: (value) => {
        // alert(`Deleted ticket ${value.id}`);
        const updatedTickets = this.tickets().filter((ticket) => ticket.id !== value.id);
        this.tickets.set(updatedTickets);
      },
      error: (err) => {
        alert('Error occured');
      },
    });
  }
}
