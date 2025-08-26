import { api } from '@/lib/api';

export interface PortfolioItem {
  id: string;
  name: string;
  quantity: number;
  totalValue: number;
}

export interface PortfolioResponse {
  data: PortfolioItem[];
}

export async function getUserPortfolio(): Promise<PortfolioResponse> {
  return api.fetchWrapper(`/portfolio`);
}
