export type PaymentStatus = "completed" | "pending" | "failed" | "refunded";

export interface Payment {
  id: string;
  amount: number;
  status: PaymentStatus;
  date: string;
  description: string;
  customerAddress: string;
  customerName?: string;
  currency?: string;
  clientId?: string;
}

export interface PaymentSearchResponse {
  payments: Payment[];
  total: number;
  page: number;
  pageSize: number;
}
