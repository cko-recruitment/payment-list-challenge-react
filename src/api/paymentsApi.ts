import axios from "axios";
import { API_URL } from "../constants";
import { PaymentSearchResponse } from "../types/payment";

export interface PaymentSearchParams {
  search?: string;
  currency?: string;
  page?: number;
  pageSize?: number;
}

export const searchPayments = async (params: PaymentSearchParams) => {
  const response = await axios.get<PaymentSearchResponse>(API_URL, { params });
  return response.data;
};
