import { DashboardData } from '../types';
import { GOOGLE_SHEETS_CONFIG } from '../config/googleSheets';

// This service handles Google Sheets API integration
// For production, you'll need to set up Google Sheets API credentials

export class GoogleSheetsService {
  private static instance: GoogleSheetsService;
  private apiKey: string = GOOGLE_SHEETS_CONFIG.API_KEY;
  private spreadsheetId: string = GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID;

  private constructor() {}

  public static getInstance(): GoogleSheetsService {
    if (!GoogleSheetsService.instance) {
      GoogleSheetsService.instance = new GoogleSheetsService();
    }
    return GoogleSheetsService.instance;
  }

  public configure(apiKey: string, spreadsheetId: string) {
    this.apiKey = apiKey;
    this.spreadsheetId = spreadsheetId;
  }

  public async fetchData(range: string = GOOGLE_SHEETS_CONFIG.RANGE): Promise<DashboardData[]> {
    try {
      // For demo purposes, return mock data
      // In production, uncomment the API call below
      return this.getMockData();

      /*
      const response = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${this.spreadsheetId}/values/${range}?key=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error(`Google Sheets API error: ${response.statusText}`);
      }

      const data = await response.json();
      return this.transformData(data.values);
      */
    } catch (error) {
      console.error('Error fetching data from Google Sheets:', error);
      throw error;
    }
  }

  private transformData(rawData: any[][]): DashboardData[] {
    if (!rawData || rawData.length < 2) {
      return [];
    }

    // Skip header row
    const dataRows = rawData.slice(1);
    
    return dataRows.map((row, index) => ({
      requestDate: row[0] || '',
      demoDate: row[1] || '',
      demoMonth: row[2] || '',
      channel: row[3] || '',
      pssName: row[4] || '',
      platform: row[5] || '',
      clientName: row[6] || '',
      resellerEnterprise: row[7] || '',
      kamName: row[8] || '',
      region: row[9] || '',
      potentialRevenuePerMonth: parseFloat(row[10]) || 0,
      expectedDealClosureMonth: row[11] || '',
    }));
  }

  private getMockData(): DashboardData[] {
    // Mock data for demonstration
    return [
      {
        requestDate: '2024-01-15',
        demoDate: '2024-01-20',
        demoMonth: 'January 2024',
        channel: 'Direct Sales',
        pssName: 'John Smith',
        platform: 'Enterprise Cloud',
        clientName: 'Acme Corporation',
        resellerEnterprise: 'Enterprise',
        kamName: 'Sarah Johnson',
        region: 'North America',
        potentialRevenuePerMonth: 25000,
        expectedDealClosureMonth: 'March 2024',
      },
      {
        requestDate: '2024-01-18',
        demoDate: '2024-01-25',
        demoMonth: 'January 2024',
        channel: 'Partner',
        pssName: 'Mike Davis',
        platform: 'SaaS Platform',
        clientName: 'TechStart Inc',
        resellerEnterprise: 'Reseller',
        kamName: 'David Wilson',
        region: 'Europe',
        potentialRevenuePerMonth: 15000,
        expectedDealClosureMonth: 'February 2024',
      },
      {
        requestDate: '2024-01-22',
        demoDate: '2024-01-28',
        demoMonth: 'January 2024',
        channel: 'Online',
        pssName: 'Lisa Chen',
        platform: 'Mobile App',
        clientName: 'Global Retail Ltd',
        resellerEnterprise: 'Enterprise',
        kamName: 'Emily Brown',
        region: 'Asia Pacific',
        potentialRevenuePerMonth: 35000,
        expectedDealClosureMonth: 'April 2024',
      },
      {
        requestDate: '2024-02-01',
        demoDate: '2024-02-05',
        demoMonth: 'February 2024',
        channel: 'Direct Sales',
        pssName: 'Robert Taylor',
        platform: 'Enterprise Cloud',
        clientName: 'Manufacturing Pro',
        resellerEnterprise: 'Enterprise',
        kamName: 'Michael Green',
        region: 'North America',
        potentialRevenuePerMonth: 45000,
        expectedDealClosureMonth: 'May 2024',
      },
      {
        requestDate: '2024-02-03',
        demoDate: '2024-02-08',
        demoMonth: 'February 2024',
        channel: 'Partner',
        pssName: 'Amanda White',
        platform: 'Analytics Suite',
        clientName: 'FinTech Solutions',
        resellerEnterprise: 'Reseller',
        kamName: 'Jessica Lee',
        region: 'Europe',
        potentialRevenuePerMonth: 28000,
        expectedDealClosureMonth: 'March 2024',
      },
      {
        requestDate: '2024-02-10',
        demoDate: '2024-02-15',
        demoMonth: 'February 2024',
        channel: 'Online',
        pssName: 'Chris Martinez',
        platform: 'SaaS Platform',
        clientName: 'Healthcare Systems',
        resellerEnterprise: 'Enterprise',
        kamName: 'Ryan Clark',
        region: 'North America',
        potentialRevenuePerMonth: 32000,
        expectedDealClosureMonth: 'April 2024',
      },
    ];
  }
}