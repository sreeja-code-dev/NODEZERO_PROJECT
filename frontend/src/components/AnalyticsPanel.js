import React from 'react';
import { TrendingUp, TrendingDown, Activity, Package } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { analyticsData } from '../data/mockData';

const AnalyticsPanel = () => {
  return (
    <div className="space-y-6" data-testid="analytics-panel">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="glass-card rounded-lg p-6" data-testid="kpi-delivery-time">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">Avg Delivery Time</span>
            <TrendingDown className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-3xl font-mono font-bold text-cyan-400">
            {analyticsData.performanceMetrics.avgDeliveryTime}
            <span className="text-lg text-zinc-500 ml-1">days</span>
          </div>
          <div className="text-xs text-green-400 mt-2">-12% from last month</div>
        </div>

        <div className="glass-card rounded-lg p-6" data-testid="kpi-on-time">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">On-Time Delivery</span>
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-3xl font-mono font-bold text-green-400">
            {analyticsData.performanceMetrics.onTimeDelivery}%
          </div>
          <div className="text-xs text-green-400 mt-2">+5% from last month</div>
        </div>

        <div className="glass-card rounded-lg p-6" data-testid="kpi-shipments">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">Total Shipments</span>
            <Package className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-mono font-bold">
            {analyticsData.performanceMetrics.totalShipments.toLocaleString()}
          </div>
          <div className="text-xs text-cyan-400 mt-2">This month</div>
        </div>

        <div className="glass-card rounded-lg p-6" data-testid="kpi-routes">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">Active Routes</span>
            <Activity className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-mono font-bold text-purple-400">
            {analyticsData.performanceMetrics.activeRoutes}
          </div>
          <div className="text-xs text-zinc-400 mt-2">Operational</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-12 gap-4">
        {/* Capacity Utilization */}
        <div className="col-span-8 glass-card rounded-lg p-6" data-testid="capacity-chart">
          <h3 className="text-lg font-heading font-semibold mb-4">Capacity Utilization Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData.capacityUtilization}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
              <XAxis dataKey="month" stroke="#52525B" />
              <YAxis stroke="#52525B" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18181B',
                  border: '1px solid rgba(34, 211, 238, 0.3)',
                  borderRadius: '8px',
                  color: '#FAFAFA',
                }}
              />
              <Line
                type="monotone"
                dataKey="utilization"
                stroke="#22D3EE"
                strokeWidth={3}
                dot={{ fill: '#22D3EE', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Distribution */}
        <div className="col-span-4 glass-card rounded-lg p-6" data-testid="risk-distribution-chart">
          <h3 className="text-lg font-heading font-semibold mb-4">Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.riskDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {analyticsData.riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18181B',
                  border: '1px solid rgba(34, 211, 238, 0.3)',
                  borderRadius: '8px',
                  color: '#FAFAFA',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {analyticsData.riskDistribution.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-zinc-400">{item.name}</span>
                </div>
                <span className="font-mono font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Disruption Trends */}
      <div className="glass-card rounded-lg p-6" data-testid="disruption-trends-chart">
        <h3 className="text-lg font-heading font-semibold mb-4">Disruption Trends by Type</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analyticsData.disruptionTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
            <XAxis dataKey="month" stroke="#52525B" />
            <YAxis stroke="#52525B" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#18181B',
                border: '1px solid rgba(34, 211, 238, 0.3)',
                borderRadius: '8px',
                color: '#FAFAFA',
              }}
            />
            <Legend />
            <Bar dataKey="weather" fill="#22D3EE" />
            <Bar dataKey="labor" fill="#A855F7" />
            <Bar dataKey="equipment" fill="#EF4444" />
            <Bar dataKey="geopolitical" fill="#10B981" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsPanel;