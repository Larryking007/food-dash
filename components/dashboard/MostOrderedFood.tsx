'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

const foodItems = [
  { name: 'Fresh Salad Bowl', price: 'IDR 45,000', emoji: '🥗' },
  { name: 'Chicken Noodles', price: 'IDR 75,000', emoji: '🍜' },
  { name: 'Smoothie Fruits', price: 'IDR 45,000', emoji: '🥤' },
  { name: 'Hot Chicken Wings', price: 'IDR 45,000', emoji: '🍗' },
];

export function MostOrderedFood() {
  return (
    <Card className="h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-text-primary">Most Ordered Food</h3>
          <p className="text-xs text-gray-400 mt-0.5">Adipiscing elit, sed do eiusmod tempor</p>
        </div>
        <Button variant="outline" size="sm">View Report</Button>
      </div>

      {/* Food List */}
      <div className="space-y-3">
        {foodItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl">
                {item.emoji}
              </div>
              <span className="text-sm font-medium text-gray-700">{item.name}</span>
            </div>
            <span className="text-sm text-gray-500">{item.price}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
