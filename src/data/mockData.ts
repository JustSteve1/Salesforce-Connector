export interface KpiMetric {
  id: string
  label: string
  value: string
  change: number
  changeLabel: string
  icon: 'revenue' | 'users' | 'conversion' | 'order'
}

export interface RevenuePoint {
  month: string
  revenue: number
  visitors: number
}

export interface CategoryDatum {
  category: string
  sales: number
  fill: string
}

export interface TrafficSource {
  name: string
  value: number
  fill: string
}

export interface TopProduct {
  id: string
  name: string
  category: string
  unitsSold: number
  revenue: number
  trend: number
}

export interface ActivityItem {
  id: string
  user: string
  action: string
  target: string
  time: string
  avatar: string
}

export const kpiMetrics: KpiMetric[] = [
  {
    id: 'revenue',
    label: 'Total Revenue',
    value: '$284,592',
    change: 12.5,
    changeLabel: 'vs last month',
    icon: 'revenue',
  },
  {
    id: 'users',
    label: 'Active Users',
    value: '18,429',
    change: 8.2,
    changeLabel: 'vs last month',
    icon: 'users',
  },
  {
    id: 'conversion',
    label: 'Conversion Rate',
    value: '3.24%',
    change: -0.4,
    changeLabel: 'vs last month',
    icon: 'conversion',
  },
  {
    id: 'aov',
    label: 'Avg Order Value',
    value: '$87.42',
    change: 5.1,
    changeLabel: 'vs last month',
    icon: 'order',
  },
]

export const revenueTrend: RevenuePoint[] = [
  { month: 'Jan', revenue: 18200, visitors: 12400 },
  { month: 'Feb', revenue: 19800, visitors: 13100 },
  { month: 'Mar', revenue: 21500, visitors: 14200 },
  { month: 'Apr', revenue: 20100, visitors: 13800 },
  { month: 'May', revenue: 23400, visitors: 15100 },
  { month: 'Jun', revenue: 24800, visitors: 16200 },
  { month: 'Jul', revenue: 26200, visitors: 17100 },
  { month: 'Aug', revenue: 25600, visitors: 16800 },
  { month: 'Sep', revenue: 27100, visitors: 17900 },
  { month: 'Oct', revenue: 28900, visitors: 19200 },
  { month: 'Nov', revenue: 31200, visitors: 20400 },
  { month: 'Dec', revenue: 32800, visitors: 21800 },
]

export const categoryBreakdown: CategoryDatum[] = [
  { category: 'Electronics', sales: 42800, fill: '#6366f1' },
  { category: 'Apparel', sales: 31200, fill: '#818cf8' },
  { category: 'Home & Garden', sales: 28400, fill: '#a5b4fc' },
  { category: 'Sports', sales: 22100, fill: '#c7d2fe' },
  { category: 'Beauty', sales: 18900, fill: '#e0e7ff' },
  { category: 'Books', sales: 14200, fill: '#eef2ff' },
]

export const trafficSources: TrafficSource[] = [
  { name: 'Organic Search', value: 38, fill: '#6366f1' },
  { name: 'Direct', value: 24, fill: '#8b5cf6' },
  { name: 'Social Media', value: 18, fill: '#a78bfa' },
  { name: 'Email', value: 12, fill: '#c4b5fd' },
  { name: 'Referral', value: 8, fill: '#ddd6fe' },
]

export const topProducts: TopProduct[] = [
  {
    id: '1',
    name: 'Wireless Pro Headphones',
    category: 'Electronics',
    unitsSold: 1247,
    revenue: 186450,
    trend: 14.2,
  },
  {
    id: '2',
    name: 'Ultra Comfort Sneakers',
    category: 'Apparel',
    unitsSold: 982,
    revenue: 88380,
    trend: 8.7,
  },
  {
    id: '3',
    name: 'Smart Home Hub',
    category: 'Electronics',
    unitsSold: 756,
    revenue: 75600,
    trend: 22.1,
  },
  {
    id: '4',
    name: 'Organic Skincare Set',
    category: 'Beauty',
    unitsSold: 634,
    revenue: 44380,
    trend: -2.3,
  },
  {
    id: '5',
    name: 'Yoga Mat Premium',
    category: 'Sports',
    unitsSold: 521,
    revenue: 26050,
    trend: 5.4,
  },
]

export const recentActivity: ActivityItem[] = [
  {
    id: '1',
    user: 'Sarah Chen',
    action: 'placed an order for',
    target: 'Wireless Pro Headphones',
    time: '2 min ago',
    avatar: 'SC',
  },
  {
    id: '2',
    user: 'Marcus Johnson',
    action: 'subscribed to',
    target: 'Premium Plan',
    time: '14 min ago',
    avatar: 'MJ',
  },
  {
    id: '3',
    user: 'Emily Rodriguez',
    action: 'left a review on',
    target: 'Ultra Comfort Sneakers',
    time: '32 min ago',
    avatar: 'ER',
  },
  {
    id: '4',
    user: 'David Kim',
    action: 'returned',
    target: 'Smart Home Hub',
    time: '1 hr ago',
    avatar: 'DK',
  },
  {
    id: '5',
    user: 'Lisa Thompson',
    action: 'added to cart',
    target: 'Organic Skincare Set',
    time: '2 hr ago',
    avatar: 'LT',
  },
]

export const navItems = [
  { id: 'overview', label: 'Overview', icon: 'layout-dashboard' as const },
  { id: 'analytics', label: 'Analytics', icon: 'bar-chart-3' as const },
  { id: 'customers', label: 'Customers', icon: 'users' as const },
  { id: 'products', label: 'Products', icon: 'package' as const },
  { id: 'reports', label: 'Reports', icon: 'file-text' as const },
  { id: 'settings', label: 'Settings', icon: 'settings' as const },
]
