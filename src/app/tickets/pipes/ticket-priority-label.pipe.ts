import { Pipe, PipeTransform } from '@angular/core';
import { TicketPriority } from '../models/ticket.model';

@Pipe({
  name: 'ticketPriorityLabel',
})
export class TicketPriorityLabelPipe implements PipeTransform {
  transform(priority: TicketPriority): string {
    const labels: Record<TicketPriority, string> = {
      low: 'Low priority',
      medium: 'Medium priority',
      high: 'High priority',
    };

    return labels[priority];
  }
}
