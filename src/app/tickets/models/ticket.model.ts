export type TicketStatus = 'open' | 'in-progress' | 'closed';

export type TicketPriority = 'low' | 'medium' | 'high';

export type Ticket = {
  id: string;
  title: string;
  description: string;
  customerName: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
};

export type CreateTicketPayload = {
  title: string;
  description: string;
  customerName: string;
  priority: TicketPriority;
};
