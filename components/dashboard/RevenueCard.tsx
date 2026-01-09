'use client';

import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { TrendingUp } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { revenueData } from '@/lib/data';

export function RevenueCard() {
  return (
    <Card className="h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-sm font-semibold text-text-primary">Revenue</h3>
        <Button variant="outline" size="sm">View Report</Button>
      </div>

      {/* Revenue Amount */}
      <div className="mb-1">
        <h2 className="text-[28px] font-bold text-text-primary">IDR 7.852.000</h2>
      </div>

      {/* Percentage Change */}
      <div className="flex items-center gap-1.5 mb-1">
        <TrendingUp size={14} className="text-green-500" />
        <span className="text-sm font-medium text-green-500">2.1%</span>
        <span className="text-sm text-gray-400">vs last week</span>
      </div>

      {/* Date Range */}
      <p className="text-sm text-gray-400 mb-6">Sales from 1-12 Dec, 2020</p>

      {/* Chart */}
      <div className="h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={revenueData} barGap={4} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
              dy={10}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                fontSize: '12px',
              }}
              cursor={{ fill: 'rgba(0,0,0,0.03)' }}
            />
            <Bar
              dataKey="thisWeek"
              fill="#6366F1"
              radius={[4, 4, 0, 0]}
              name="Last 6 days"
              maxBarSize={12}
            />
            <Bar
              dataKey="lastWeek"
              fill="#D1D5DB"
              radius={[4, 4, 0, 0]}
              name="Last Week"
              maxBarSize={12}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mt-4">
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
