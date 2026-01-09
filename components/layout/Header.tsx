'use client';

import { Search, Bell, ChevronDown } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6">
      {/* Search Bar - Wide with icon on right */}
      <div className="relative flex-1 max-w-[500px]">
        <input
          type="text"
          placeholder="Search"
          className="w-full h-11 px-4 pr-12 rounded-lg bg-[#F5F6FA] border border-gray-200 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 focus:border-[#6366F1]"
        />
        <Search
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 rounded-lg px-3 py-2 transition-colors">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
            <span className="text-white text-sm">🍔</span>
          </div>
          <span className="text-sm font-medium text-gray-700">Delicious Burger</span>
          <ChevronDown size={16} className="text-gray-400" />
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors">
          <Bell size={20} className="text-gray-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
