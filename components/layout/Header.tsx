'use client';

import { Search, Bell, ChevronDown } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6">
      {/* Search Bar */}
      <div className="relative w-[400px]">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          size={18}
        />
        <input
          type="text"
          placeholder="Search"
          className="w-full h-10 pl-10 pr-4 rounded-lg bg-page-bg border-0 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-sidebar-active/20"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 rounded-lg px-3 py-2 transition-colors">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
            <span className="text-white text-sm">🍔</span>
          </div>
          <span className="text-sm font-medium text-text-primary">Delicious Burger</span>
          <ChevronDown size={16} className="text-text-muted" />
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors">
          <Bell size={20} className="text-text-secondary" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
