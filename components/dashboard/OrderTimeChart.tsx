'use client';

import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { orderTimeData } from '@/lib/data';

export function OrderTimeChart() {
  const COLORS = ['#F97316', '#8B5CF6', '#EAB308'];

  return (
    <Card className="relative">
      <CardHeader
        title="Order Time"
        subtitle="From 1-6 Dec, 2020"
        action={<Button variant="outline" size="sm">View Report</Button>}
      />

      {/* Chart Container */}
      <div className="relative h-[160px] flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={orderTimeData}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={70}
              paddingAngle={2}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              {orderTimeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Tooltip Card - Positioned on the chart */}
        <div className="absolute top-4 right-4 bg-sidebar-bg text-white rounded-lg px-3 py-2 shadow-lg">
          <div className="text-xs font-medium text-chart-orange">Afternoon</div>
          <div className="text-[10px] text-gray-300">1pm - 4pm</div>
          <div className="text-sm font-bold mt-1">1,890 orders</div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4">
        {orderTimeData.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: COLORS[index] }}
            ></div>
            <div className="text-xs text-text-muted">
              <span>{item.name}</span>
              <span className="ml-1 font-medium text-text-primary">{item.value}%</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
