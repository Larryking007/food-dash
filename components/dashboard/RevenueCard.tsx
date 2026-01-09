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
  ReferenceLine,
} from 'recharts';
import { revenueData } from '@/lib/data';

export function RevenueCard() {
  return (
    <Card className="col-span-2 relative">
      <CardHeader
        title="Revenue"
        action={<Button variant="outline" size="sm">View Report</Button>}
      />

      {/* Revenue Amount */}
      <div className="mb-1">
        <h2 className="text-2xl font-bold text-text-primary">IDR 7.852.000</h2>
      </div>

      {/* Percentage Change */}
      <div className="flex items-center gap-2 mb-1">
        <div className="flex items-center gap-1 text-success">
          <TrendingUp size={14} />
          <span className="text-sm font-medium">2.1%</span>
        </div>
        <span className="text-xs text-text-muted">vs last week</span>
      </div>

      {/* Date Range */}
      <p className="text-xs text-text-muted mb-4">Sales from 1-12 Dec, 2020</p>

      {/* Chart */}
      <div className="h-[180px] mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={revenueData} barGap={2}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1E2A5E',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                fontSize: '12px',
              }}
              cursor={{ fill: 'rgba(0,0,0,0.05)' }}
            />
            <Bar
              dataKey="thisWeek"
              fill="#3B82F6"
              radius={[4, 4, 0, 0]}
              name="Last 6 days"
            />
            <Bar
              dataKey="lastWeek"
              fill="#93C5FD"
              radius={[4, 4, 0, 0]}
              name="Last Week"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-chart-blue"></div>
          <span className="text-xs text-text-muted">Last 6 days</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-chart-blue-light"></div>
          <span className="text-xs text-text-muted">Last Week</span>
        </div>
      </div>

      {/* Cursor Annotation - Decorative */}
      <div className="absolute top-[180px] right-[80px] pointer-events-none">
        <div className="flex items-center gap-1">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#22C55E">
            <path d="M4 4l16 8-8 4-4 8-4-20z" />
          </svg>
          <span className="text-xs font-medium text-success">Silvernus Ifoghale</span>
        </div>
      </div>
    </Card>
  );
}
