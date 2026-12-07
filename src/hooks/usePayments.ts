import { useQuery } from "@tanstack/react-query";
import { PaymentSearchParams, searchPayments } from "../api/paymentsApi";

export const usePayments = (params: PaymentSearchParams) =>
  useQuery({
    queryKey: ["payments", params],
    queryFn: () => searchPayments(params),
  });
