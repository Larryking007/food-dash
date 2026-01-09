'use client';

import { Search, Bell, ChevronDown, Menu } from 'lucide-react';

interface HeaderProps {
  toggleSidebar?: () => void;
}

export function Header({ toggleSidebar }: HeaderProps) {
  return (
    <header className="h-16 bg-white flex items-center justify-between lg:justify-center gap-4 px-4 lg:px-0">
      {/* Mobile Toggle */}
      <button
        className="lg:hidden p-2 -ml-2 hover:bg-gray-100 rounded-lg text-gray-700"
        onClick={toggleSidebar}
      >
        <Menu size={24} />
      </button>

      {/* Search Bar - Wide with icon on right */}
      <div className="relative flex-1 max-w-[530px]">
        <input
          type="text"
          placeholder="Search"
          className="w-full h-11 px-6 pr-12 rounded-lg bg-[#F5F6FA] border border-gray-200 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none "
        />
        <Search
          className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400"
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
          <span className="hidden md:inline text-sm font-medium text-gray-700">Delicious Burger</span>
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
