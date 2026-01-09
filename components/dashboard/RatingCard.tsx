'use client';

import { Card } from '@/components/ui/Card';

export function RatingCard() {
  return (
    <Card className="h-full">
      <h3 className="text-sm font-semibold text-text-primary mb-1">Your Rating</h3>
      <p className="text-xs text-gray-400 mb-4">Lorem ipsum dolor sit amet, consectetur</p>

      {/* Venn Diagram Style Rating Circles */}
      <div className="relative h-[200px] w-full">
        {/* Hygiene - Top Left (Purple/Blue circle) */}
        <div className="absolute left-6 top-2">
          <div className="w-[100px] h-[100px] rounded-full bg-[#818CF8] flex flex-col items-center justify-center text-white shadow-lg border-4 border-[#6366F1]">
            <span className="text-2xl font-bold leading-none">85%</span>
            <span className="text-[10px] mt-1">Hygiene</span>
          </div>
        </div>

        {/* Food Taste - Right (Large Orange circle with ring) */}
        <div className="absolute right-2 top-6">
          <div className="relative w-[130px] h-[130px]">
            {/* Outer orange ring */}
            <div className="absolute inset-0 rounded-full border-4 border-[#F97316]"></div>
            {/* Inner filled circle */}
            <div className="absolute inset-2 rounded-full bg-[#F97316] flex flex-col items-center justify-center text-white">
              <span className="text-3xl font-bold leading-none">85%</span>
              <span className="text-xs mt-1">Food Taste</span>
            </div>
          </div>
        </div>

        {/* Packaging - Bottom Left (Teal/Cyan circle) */}
        <div className="absolute left-2 bottom-2">
          <div className="w-[90px] h-[90px] rounded-full bg-[#22D3EE] flex flex-col items-center justify-center text-white shadow-lg border-4 border-[#06B6D4]">
            <span className="text-xl font-bold leading-none">92%</span>
            <span className="text-[9px] mt-1">Packaging</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
