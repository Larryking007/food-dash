'use client';

import { Card } from '@/components/ui/Card';
import { mostOrderedFood } from '@/lib/data';

export function MostOrderedFood() {
  return (
    <Card>
      <h3 className="text-sm font-semibold text-text-primary mb-1">Most Ordered Food</h3>
      <p className="text-xs text-text-muted mb-4">Adipiscing elit, sed do eiusmod tempor</p>

      <div className="space-y-3">
        {mostOrderedFood.map((food) => (
          <div
            key={food.id}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-page-bg transition-colors cursor-pointer"
          >
            {/* Food Icon */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
              style={{ backgroundColor: `${food.color}20` }}
            >
              {food.id === 1 && '🥗'}
              {food.id === 2 && '🍜'}
              {food.id === 3 && '🥤'}
              {food.id === 4 && '🍗'}
            </div>

            {/* Food Details */}
            <div className="flex-1">
              <h4 className="text-sm font-medium text-text-primary">{food.name}</h4>
            </div>

            {/* Price */}
            <span className="text-xs text-text-muted">{food.price}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
