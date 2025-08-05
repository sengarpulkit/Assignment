import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { DashboardData } from '../types';

interface ChartsProps {
  data: DashboardData[];
}

const Charts: React.FC<ChartsProps> = ({ data }) => {
  // Revenue by Channel
  const revenueByChannel = data.reduce((acc, item) => {
    const existing = acc.find(x => x.channel === item.channel);
    if (existing) {
      existing.revenue += item.potentialRevenuePerMonth;
      existing.deals += 1;
    } else {
      acc.push({
        channel: item.channel,
        revenue: item.potentialRevenuePerMonth,
        deals: 1,
      });
    }
    return acc;
  }, [] as Array<{ channel: string; revenue: number; deals: number }>);

  // Revenue by Region
  const revenueByRegion = data.reduce((acc, item) => {
    const existing = acc.find(x => x.region === item.region);
    if (existing) {
      existing.revenue += item.potentialRevenuePerMonth;
    } else {
      acc.push({
        region: item.region,
        revenue: item.potentialRevenuePerMonth,
      });
    }
    return acc;
  }, [] as Array<{ region: string; revenue: number }>);

  // Revenue by Month
  const revenueByMonth = data.reduce((acc, item) => {
    const existing = acc.find(x => x.month === item.expectedDealClosureMonth);
    if (existing) {
      existing.revenue += item.potentialRevenuePerMonth;
    } else {
      acc.push({
        month: item.expectedDealClosureMonth,
        revenue: item.potentialRevenuePerMonth,
      });
    }
    return acc;
  }, [] as Array<{ month: string; revenue: number }>);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      {/* Revenue by Channel Bar Chart */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Channel</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueByChannel}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="channel" />
            <YAxis tickFormatter={formatCurrency} />
            <Tooltip formatter={(value) => [formatCurrency(value as number), 'Revenue']} />
            <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Revenue by Region Pie Chart */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Region</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={revenueByRegion}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ region, percent }) => `${region} ${((percent || 0) * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="revenue"
            >
              {revenueByRegion.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [formatCurrency(value as number), 'Revenue']} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Revenue Timeline */}
      <div className="card p-6 lg:col-span-2">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Expected Revenue Timeline</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueByMonth}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis tickFormatter={formatCurrency} />
            <Tooltip formatter={(value) => [formatCurrency(value as number), 'Revenue']} />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Deals by Channel */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Deals by Channel</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueByChannel}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="channel" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="deals" fill="#10B981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Platform Distribution */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Distribution</h3>
        <div className="space-y-4">
          {data.reduce((acc, item) => {
            const existing = acc.find(x => x.platform === item.platform);
            if (existing) {
              existing.count += 1;
            } else {
              acc.push({ platform: item.platform, count: 1 });
            }
            return acc;
          }, [] as Array<{ platform: string; count: number }>)
          .sort((a, b) => b.count - a.count)
          .map((item, index) => (
            <div key={item.platform} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className="text-sm font-medium text-gray-700">{item.platform}</span>
              </div>
              <span className="text-sm text-gray-500">{item.count} deals</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Charts;