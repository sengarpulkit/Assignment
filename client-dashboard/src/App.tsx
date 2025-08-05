import React, { useState, useEffect, useMemo } from 'react';
import { DashboardData, DashboardStats, FilterOptions } from './types';
import { GoogleSheetsService } from './services/googleSheetsService';
import StatsCards from './components/StatsCards';
import Charts from './components/Charts';
import DataTable from './components/DataTable';
import { RefreshCw, Download } from 'lucide-react';

function App() {
  const [data, setData] = useState<DashboardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [filters, setFilters] = useState<Partial<FilterOptions>>({});

  const googleSheetsService = GoogleSheetsService.getInstance();

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedData = await googleSheetsService.fetchData();
      setData(fetchedData);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      return Object.entries(filters).every(([key, values]) => {
        if (!values || values.length === 0) return true;
        const itemValue = item[key as keyof DashboardData];
        return values.includes(itemValue as string);
      });
    });
  }, [data, filters]);

  const stats: DashboardStats = useMemo(() => {
    const totalRevenue = filteredData.reduce((sum, item) => sum + item.potentialRevenuePerMonth, 0);
    const channelCounts = filteredData.reduce((acc, item) => {
      acc[item.channel] = (acc[item.channel] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const regionCounts = filteredData.reduce((acc, item) => {
      acc[item.region] = (acc[item.region] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const topChannel = Object.entries(channelCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
    const topRegion = Object.entries(regionCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

    return {
      totalDeals: filteredData.length,
      totalPotentialRevenue: totalRevenue,
      averageDealValue: filteredData.length > 0 ? totalRevenue / filteredData.length : 0,
      topPerformingChannel: topChannel,
      topPerformingRegion: topRegion,
    };
  }, [filteredData]);

  const exportToCSV = () => {
    if (filteredData.length === 0) return;

    const headers = [
      'Request Date',
      'Demo Date',
      'Demo Month',
      'Channel',
      'PSS Name',
      'Platform',
      'Client Name',
      'Reseller/Enterprise',
      'KAM Name',
      'Region',
      'Potential Revenue per Month',
      'Expected Deal Closure Month',
    ];

    const csvContent = [
      headers.join(','),
      ...filteredData.map(row => [
        row.requestDate,
        row.demoDate,
        row.demoMonth,
        row.channel,
        row.pssName,
        row.platform,
        row.clientName,
        row.resellerEnterprise,
        row.kamName,
        row.region,
        row.potentialRevenuePerMonth,
        row.expectedDealClosureMonth,
      ].map(field => `"${field}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `dashboard-data-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-12 w-12 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-lg text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
            <p className="text-red-800 mb-4">{error}</p>
            <button
              onClick={fetchData}
              className="btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Sales Dashboard</h1>
              <p className="mt-1 text-sm text-gray-500">
                {lastUpdated && `Last updated: ${lastUpdated.toLocaleString()}`}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={exportToCSV}
                className="btn-secondary flex items-center space-x-2"
              >
                <Download className="h-4 w-4" />
                <span>Export CSV</span>
              </button>
              <button
                onClick={fetchData}
                className="btn-primary flex items-center space-x-2"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Charts */}
        <Charts data={filteredData} />

        {/* Data Table */}
        <DataTable data={filteredData} onFilterChange={setFilters} />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>© 2024 Sales Dashboard. Professional analytics for your business.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
