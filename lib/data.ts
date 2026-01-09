// Revenue Chart Data
export const revenueData = [
  { day: '01', thisWeek: 45, lastWeek: 35 },
  { day: '02', thisWeek: 52, lastWeek: 42 },
  { day: '03', thisWeek: 48, lastWeek: 38 },
  { day: '04', thisWeek: 55, lastWeek: 45 },
  { day: '05', thisWeek: 42, lastWeek: 50 },
  { day: '06', thisWeek: 58, lastWeek: 48 },
  { day: '07', thisWeek: 52, lastWeek: 42 },
  { day: '08', thisWeek: 48, lastWeek: 38 },
  { day: '09', thisWeek: 62, lastWeek: 52 },
  { day: '10', thisWeek: 75, lastWeek: 55 },
  { day: '11', thisWeek: 68, lastWeek: 58 },
  { day: '12', thisWeek: 72, lastWeek: 52 },
];

// Order Time Distribution
export const orderTimeData = [
  { name: 'Afternoon', value: 40, color: '#F97316', hours: '1pm - 4pm', orders: 1890 },
  { name: 'Evening', value: 32, color: '#8B5CF6', hours: '5pm - 9pm', orders: 1512 },
  { name: 'Morning', value: 28, color: '#EAB308', hours: '9am - 12pm', orders: 1323 },
];

// Most Ordered Food
export const mostOrderedFood = [
  { 
    id: 1, 
    name: 'Fresh Salad Bowl', 
    price: 'IDR 45.000',
    image: '/food/salad.png',
    color: '#22C55E'
  },
  { 
    id: 2, 
    name: 'Chicken Noodles', 
    price: 'IDR 75.000',
    image: '/food/noodles.png',
    color: '#F97316'
  },
  { 
    id: 3, 
    name: 'Smoothie Fruits', 
    price: 'IDR 45.000',
    image: '/food/smoothie.png',
    color: '#EAB308'
  },
  { 
    id: 4, 
    name: 'Hot Chicken Wings', 
    price: 'IDR 45.000',
    image: '/food/wings.png',
    color: '#EF4444'
  },
];

// Orders Chart Data
export const ordersData = [
  { day: '01', thisWeek: 380, lastWeek: 420 },
  { day: '02', thisWeek: 450, lastWeek: 480 },
  { day: '03', thisWeek: 420, lastWeek: 400 },
  { day: '04', thisWeek: 520, lastWeek: 490 },
  { day: '05', thisWeek: 480, lastWeek: 520 },
  { day: '06', thisWeek: 550, lastWeek: 510 },
];

// Navigation Items
export const menuItems = [
  { icon: 'LayoutDashboard', label: 'Dashboard', href: '/', active: true },
  { icon: 'ShoppingBag', label: 'Food Order', href: '/orders', active: false },
  { icon: 'BookOpen', label: 'Manage Menu', href: '/menu', active: false },
  { icon: 'MessageSquare', label: 'Customer Review', href: '/reviews', active: false },
];

export const otherItems = [
  { icon: 'Settings', label: 'Settings', href: '/settings' },
  { icon: 'CreditCard', label: 'Payment', href: '/payment' },
  { icon: 'Users', label: 'Accounts', href: '/accounts' },
  { icon: 'HelpCircle', label: 'Help', href: '/help' },
];
