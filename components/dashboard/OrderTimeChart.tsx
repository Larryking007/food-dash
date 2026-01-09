'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const orderTimeData = [
  { name: 'Afternoon', value: 40, hours: '1pm - 4pm', orders: 1890 },
  { name: 'Evening', value: 32, hours: '5pm - 9pm', orders: 1512 },
  { name: 'Morning', value: 28, hours: '9am - 12pm', orders: 1323 },
];

// Blue/purple gradient colors matching the design
const COLORS = ['#6366F1', '#818CF8', '#C7D2FE'];

export function OrderTimeChart() {
  return (
    <Card className="h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <div>
          <h3 className="text-sm font-semibold text-text-primary">Order Time</h3>
          <p className="text-xs text-gray-400 mt-0.5">From 1-6 Dec, 2020</p>
        </div>
        <Button variant="outline" size="sm">View Report</Button>
      </div>

      {/* Chart Container */}
      <div className="relative h-[180px] flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={orderTimeData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={75}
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

        {/* Tooltip Card - Dark theme, positioned on chart */}
        <div className="absolute top-6 right-8 bg-[#1E293B] text-white rounded-xl px-4 py-3 shadow-xl">
          <div className="text-sm font-medium text-white">Afternoon</div>
          <div className="text-xs text-gray-300">1pm - 4pm</div>
          <div className="text-lg font-bold mt-1">1.890 orders</div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mt-2 px-2">
        {orderTimeData.map((item, index) => (
          <div key={item.name} className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 mb-1">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: COLORS[index] }}
              ></div>
              <span className="text-xs text-gray-500">{item.name}</span>
            </div>
            <span className="text-xs font-semibold text-gray-700">{item.value}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
