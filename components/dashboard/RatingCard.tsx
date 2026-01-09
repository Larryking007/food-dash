'use client';

import { Card } from '@/components/ui/Card';

export function RatingCard() {
  return (
    <Card className="overflow-hidden">
      <h3 className="text-sm font-semibold text-text-primary mb-1">Your Rating</h3>
      <p className="text-xs text-text-muted mb-4">Lorem ipsum dolor sit amet, consectetur</p>

      {/* Venn Diagram Style Rating */}
      <div className="relative h-[180px] w-full">
        {/* Orange ring with name */}
        <div className="absolute left-2 top-4">
          <div className="relative w-[130px] h-[130px]">
            {/* Outer orange ring */}
            <div className="absolute inset-0 rounded-full border-[6px] border-chart-orange"></div>
            {/* Name label - rotated */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="text-[10px] font-bold text-chart-purple tracking-[0.15em] whitespace-nowrap"
                style={{ transform: 'rotate(-20deg)' }}
              >
                NNADI EMMANUEL
              </span>
            </div>
          </div>
        </div>

        {/* Food Taste 85% - Orange filled circle */}
        <div className="absolute right-4 top-2">
          <div className="w-[90px] h-[90px] rounded-full bg-chart-orange flex flex-col items-center justify-center text-white shadow-lg">
            <span className="text-2xl font-bold leading-none">85%</span>
            <span className="text-[9px] mt-1">Food Taste</span>
          </div>
        </div>

        {/* Packaging 92% - Teal filled circle */}
        <div className="absolute left-6 bottom-0">
          <div className="w-[75px] h-[75px] rounded-full bg-chart-teal flex flex-col items-center justify-center text-white shadow-lg">
            <span className="text-xl font-bold leading-none">92%</span>
            <span className="text-[8px] mt-0.5">Packaging</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
