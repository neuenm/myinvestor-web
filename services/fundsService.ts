import { api } from '@/lib/api';

export interface Fund {
  id: string;
  name: string;
  symbol: string;
  value: number;
  currency: string;
  category: string;
  profitability: {
    YTD: number;
    oneYear: number;
    threeYears: number;
    fiveYears: number;
  };
}

export interface FundsResponse {
  pagination: {
    page: number;
    limit: number;
    totalFunds: number;
    totalPages: number;
  };
  data: Fund[];
}

export async function getFunds(
  page: number = 1,
  limit: number = 20,
  options?: RequestInit
): Promise<FundsResponse> {
  return api.fetchWrapper(`/funds?page=${page}&limit=${limit}`, options);
}

export async function buyFund(fundId: string, quantity: number) {
  return api.fetchWrapper(`/funds/${fundId}/buy`, {
    method: 'POST',
    body: JSON.stringify({ quantity }),
  });
}
