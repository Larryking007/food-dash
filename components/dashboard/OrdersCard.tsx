'use client';

import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { TrendingDown } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ordersData } from '@/lib/data';

export function OrdersCard() {
  return (
    <Card>
      <CardHeader
        title="Order"
        action={<Button variant="outline" size="sm">View Report</Button>}
      />

      {/* Order Count */}
      <div className="mb-1">
        <h2 className="text-2xl font-bold text-text-primary">2.568</h2>
      </div>

      {/* Percentage Change */}
      <div className="flex items-center gap-2 mb-1">
        <div className="flex items-center gap-1 text-danger">
          <TrendingDown size={14} />
          <span className="text-sm font-medium">2.1%</span>
        </div>
        <span className="text-xs text-text-muted">vs last week</span>
      </div>

      {/* Date Range */}
      <p className="text-xs text-text-muted mb-4">Sales from 1-6 Dec, 2020</p>

      {/* Chart */}
      <div className="h-[120px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={ordersData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: '#9CA3AF' }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1E2A5E',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                fontSize: '11px',
              }}
            />
            <Line
              type="monotone"
              dataKey="thisWeek"
              stroke="#3B82F6"
              strokeWidth={2}
              dot={{ fill: '#3B82F6', strokeWidth: 0, r: 3 }}
              activeDot={{ r: 5 }}
              name="Last 6 days"
            />
            <Line
              type="monotone"
              dataKey="lastWeek"
              stroke="#9CA3AF"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              name="Last Week"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-chart-blue rounded"></div>
          <span className="text-[10px] text-text-muted">Last 6 days</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-gray-400 rounded" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #9CA3AF, #9CA3AF 2px, transparent 2px, transparent 4px)' }}></div>
          <span className="text-[10px] text-text-muted">Last Week</span>
        </div>
      </div>
    </Card>
  );
}
