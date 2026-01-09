'use client';

import { Card } from '@/components/ui/Card';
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

const ordersData = [
  { day: '01', thisWeek: 320, lastWeek: 280 },
  { day: '02', thisWeek: 280, lastWeek: 350 },
  { day: '03', thisWeek: 250, lastWeek: 300 },
  { day: '04', thisWeek: 320, lastWeek: 280 },
  { day: '05', thisWeek: 380, lastWeek: 320 },
  { day: '06', thisWeek: 520, lastWeek: 350 },
];

export function OrdersCard() {
  return (
    <Card className="h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-sm font-semibold text-text-primary">Order</h3>
        <Button variant="outline" size="sm">View Report</Button>
      </div>

      {/* Order Count */}
      <div className="mb-1">
        <h2 className="text-[28px] font-bold text-text-primary">2.568</h2>
      </div>

      {/* Percentage Change */}
      <div className="flex items-center gap-1.5 mb-1">
        <TrendingDown size={14} className="text-red-500" />
        <span className="text-sm font-medium text-red-500">2.1%</span>
        <span className="text-sm text-gray-400">vs last week</span>
      </div>

      {/* Date Range */}
      <p className="text-sm text-gray-400 mb-4">Sales from 1-6 Dec, 2020</p>

      {/* Chart */}
      <div className="h-[100px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={ordersData}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
              dy={5}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                fontSize: '11px',
              }}
            />
            <Line
              type="monotone"
              dataKey="thisWeek"
              stroke="#6366F1"
              strokeWidth={2}
              dot={{ fill: '#6366F1', strokeWidth: 0, r: 3 }}
              activeDot={{ r: 5 }}
              name="Last 6 days"
            />
            <Line
              type="monotone"
              dataKey="lastWeek"
              stroke="#D1D5DB"
              strokeWidth={2}
              dot={false}
              name="Last Week"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mt-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#6366F1]"></div>
          <span className="text-xs text-gray-500">Last 6 days</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#D1D5DB]"></div>
          <span className="text-xs text-gray-500">Last Week</span>
        </div>
      </div>
    </Card>
  );
}
