export type CustomerStatus = 'active' | 'inactive' | 'lead';

export type CustomerStatusFilter = CustomerStatus | 'all';

export type UpdateCustomerPayload = Partial<CreateCustomerPayload>;

export type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  status: CustomerStatus;
  createdAt: string;
};

export type CreateCustomerPayload = {
  name: string;
  email: string;
  company: string;
  status: CustomerStatus;
};
