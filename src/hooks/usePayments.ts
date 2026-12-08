import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { PaymentSearchParams, searchPayments } from "../api/paymentsApi";
import { PaymentSearchResponse } from "../types/payment";

export const usePayments = (params: PaymentSearchParams) =>
  useQuery<PaymentSearchResponse, AxiosError>({
    queryKey: ["payments", params],
    queryFn: () => searchPayments(params),
    placeholderData: keepPreviousData,
  });
