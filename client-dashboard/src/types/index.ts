export interface DashboardData {
  requestDate: string;
  demoDate: string;
  demoMonth: string;
  channel: string;
  pssName: string;
  platform: string;
  clientName: string;
  resellerEnterprise: string;
  kamName: string;
  region: string;
  potentialRevenuePerMonth: number;
  expectedDealClosureMonth: string;
}

export interface FilterOptions {
  channel: string[];
  platform: string[];
  region: string[];
  resellerEnterprise: string[];
  demoMonth: string[];
  expectedDealClosureMonth: string[];
}

export interface DashboardStats {
  totalDeals: number;
  totalPotentialRevenue: number;
  averageDealValue: number;
  topPerformingChannel: string;
  topPerformingRegion: string;
}