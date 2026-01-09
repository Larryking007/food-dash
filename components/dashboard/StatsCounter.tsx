'use client';

export function StatsCounter() {
  return (
    <div className="flex items-center justify-center gap-1">
      {/* First Number */}
      <div className="bg-chart-teal text-white px-3 py-2 rounded-lg">
        <span className="text-2xl font-bold">678</span>
      </div>

      {/* Divider Icon */}
      <div className="bg-sidebar-bg text-white px-2 py-2 rounded-lg">
        <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
          <rect x="2" y="2" width="12" height="3" rx="1" fill="white" />
          <rect x="2" y="8" width="12" height="3" rx="1" fill="white" />
          <rect x="2" y="14" width="12" height="3" rx="1" fill="white" />
        </svg>
      </div>

      {/* Second Number */}
      <div className="bg-chart-orange text-white px-3 py-2 rounded-lg">
        <span className="text-2xl font-bold">322</span>
      </div>
    </div>
  );
}
