'use client';

import Link from 'next/link';
import {
  LayoutDashboard,
  ShoppingBag,
  BookOpen,
  MessageSquare,
  Settings,
  CreditCard,
  Users,
  HelpCircle
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/', active: true },
  { icon: ShoppingBag, label: 'Food Order', href: '/orders', active: false },
  { icon: BookOpen, label: 'Manage Menu', href: '/menu', active: false },
  { icon: MessageSquare, label: 'Customer Review', href: '/reviews', active: false },
];

const otherItems = [
  { icon: Settings, label: 'Settings', href: '/settings' },
  { icon: CreditCard, label: 'Payment', href: '/payment' },
  { icon: Users, label: 'Accounts', href: '/accounts' },
  { icon: HelpCircle, label: 'Help', href: '/help' },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-[200px] bg-[#F0F1F7] flex flex-col py-6 px-4 border-r border-gray-200">
      {/* Logo */}
      <div className="mb-10 px-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#6366F1] flex items-center justify-center">
            <span className="text-white font-bold text-sm">G</span>
          </div>
          <span className="text-[#6366F1] font-bold text-lg tracking-tight">GOODFOOD</span>
        </div>
      </div>

      {/* Menu Section */}
      <div className="flex-1">
        <div className="mb-3 px-2">
          <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">Menu</span>
        </div>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${item.active
                    ? 'bg-[#E0E7FF] text-[#6366F1]'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
              >
                <Icon size={18} strokeWidth={2} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Others Section */}
        <div className="mt-8 mb-3 px-2">
          <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">Others</span>
        </div>
        <nav className="space-y-1">
          {otherItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200"
              >
                <Icon size={18} strokeWidth={2} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
