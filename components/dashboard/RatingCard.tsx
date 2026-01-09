'use client';

import { Card } from '@/components/ui/Card';

export function RatingCard() {
  return (
    <Card>
      <h3 className="text-sm font-semibold text-text-primary mb-1">Your Rating</h3>
      <p className="text-xs text-text-muted mb-6">Lorem ipsum dolor sit amet, consectetur</p>

      {/* Venn Diagram Style Rating */}
      <div className="relative h-[200px] flex items-center justify-center">
        {/* Left Circle - Name Label */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <div className="relative">
            {/* Orange outer ring */}
            <div className="w-[140px] h-[140px] rounded-full border-4 border-chart-orange flex items-center justify-center">
              <div className="text-center rotate-[-15deg]">
                <span className="text-xs font-bold text-chart-purple tracking-wider">NNADI EMMANUEL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Circle - Food Taste 85% */}
        <div className="absolute right-8 top-[20%]">
          <div className="w-[100px] h-[100px] rounded-full bg-chart-orange flex flex-col items-center justify-center text-white">
            <span className="text-2xl font-bold">85%</span>
            <span className="text-[10px]">Food Taste</span>
          </div>
        </div>

        {/* Bottom Circle - Packaging 92% */}
        <div className="absolute left-8 bottom-0">
          <div className="w-[80px] h-[80px] rounded-full bg-chart-teal flex flex-col items-center justify-center text-white">
            <span className="text-xl font-bold">92%</span>
            <span className="text-[8px]">Packaging</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
