// components/Sidebar.tsx
import React from 'react';
import {
  Home,
  ShoppingBag,
  FileText,
  Users,
  Settings,
  CreditCard,
  BarChart2,
  HelpCircle,
  X
} from 'lucide-react';

interface MenuItem {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  active?: boolean;
}

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

export function Sidebar({ isOpen, toggleSidebar }: SidebarProps) {
  const menuItems: MenuItem[] = [
    { icon: Home, label: 'Dashboard', active: true },
    { icon: ShoppingBag, label: 'Food Order' },
    { icon: FileText, label: 'Manage Menu' },
    { icon: Users, label: 'Customer Review' }
  ];

  const otherItems: MenuItem[] = [
    { icon: Settings, label: 'Settings' },
    { icon: CreditCard, label: 'Payment' },
    { icon: BarChart2, label: 'Accounts' },
    { icon: HelpCircle, label: 'Help' }
  ];

  return (
    <>
      {/* Mobile overlay - darkens the background when sidebar is open on mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed z-50 flex flex-col
          bg-white lg:bg-transparent
          transition-transform duration-300 ease-in-out

          /* Mobile styles: Full height drawer */
          top-0 left-0 h-full w-64 shadow-xl lg:shadow-none

          /* Desktop styles: Floating sidebar */
          lg:top-6 lg:left-6 lg:w-64 lg:h-[calc(100vh-48px)] lg:rounded-2xl

          ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
          lg:translate-x-0
        `}
      >
        <div className="flex flex-col h-full justify-between gap-6 bg-white lg:rounded-2xl lg:shadow-card lg:h-full overflow-hidden">
          {/* Logo Section */}
          <div className="p-6 pb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">G</span>
                </div>
                <span className="font-semibold text-gray-700 text-lg">GOODFOOD</span>
              </div>
              {/* Close button - only visible on mobile */}
              <button
                onClick={toggleSidebar}
                className="lg:hidden text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Scrollable content area */}
          <div className="px-4 flex-1  gap-6">
            {/* MENU Section */}
            <div className="mb-8 flex-1 justify-between gap-6">
              <h3 className="text-xs text-gray-400 uppercase tracking-wide mb-6 px-1">
                Menu
              </h3>
              <nav className="space-y-1">
                {menuItems.map((item, idx) => (
                  <button
                    key={idx}
                    className={`
                      w-full flex gap-3 
                      px-3 rounded-lg 
                      transition-all duration-200
                      ${item.active
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'text-gray-500  hover:bg-gray-100 hover:text-gray-700'
                      }
                    `}
                  >
                    <item.icon
                      size={20}
                      className={item.active ? 'text-indigo-600' : 'text-gray-400'}
                    />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* OTHERS Section */}
            <div>
              <h3 className="text-xs flex-1 justify-between text-gray-400 uppercase tracking-wide mb-3 px-3">
                Others
              </h3>
              <nav className="space-y-1">
                {otherItems.map((item, idx) => (
                  <button
                    key={idx}
                    className="
                      w-full flex items-center gap-3 
                      px-3 py-2.5 rounded-lg 
                      text-gray-500 
                      hover:bg-gray-100 hover:text-gray-700 
                      transition-all duration-200
                    "
                  >
                    <item.icon size={20} className="text-gray-400" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;