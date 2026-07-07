import { LightningElement, track } from 'lwc';

const KPI_METRICS = [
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
];

const REVENUE_TREND = [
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
];

const CATEGORY_BREAKDOWN = [
  { category: 'Electronics', sales: 42800, fill: '#6366f1' },
  { category: 'Apparel', sales: 31200, fill: '#818cf8' },
  { category: 'Home & Garden', sales: 28400, fill: '#a5b4fc' },
  { category: 'Sports', sales: 22100, fill: '#c7d2fe' },
  { category: 'Beauty', sales: 18900, fill: '#e0e7ff' },
  { category: 'Books', sales: 14200, fill: '#eef2ff' },
];

const TRAFFIC_SOURCES = [
  { name: 'Organic Search', value: 38, fill: '#6366f1' },
  { name: 'Direct', value: 24, fill: '#8b5cf6' },
  { name: 'Social Media', value: 18, fill: '#a78bfa' },
  { name: 'Email', value: 12, fill: '#c4b5fd' },
  { name: 'Referral', value: 8, fill: '#ddd6fe' },
];

const TOP_PRODUCTS = [
  {
    id: '1',
    name: 'Wireless Pro Headphones',
    category: 'Electronics',
    unitsSold: 1247,
    revenue: 186450,
    trend: 14.2,
    rank: 1,
  },
  {
    id: '2',
    name: 'Ultra Comfort Sneakers',
    category: 'Apparel',
    unitsSold: 982,
    revenue: 88380,
    trend: 8.7,
    rank: 2,
  },
  {
    id: '3',
    name: 'Smart Home Hub',
    category: 'Electronics',
    unitsSold: 756,
    revenue: 75600,
    trend: 22.1,
    rank: 3,
  },
  {
    id: '4',
    name: 'Organic Skincare Set',
    category: 'Beauty',
    unitsSold: 634,
    revenue: 44380,
    trend: -2.3,
    rank: 4,
  },
  {
    id: '5',
    name: 'Yoga Mat Premium',
    category: 'Sports',
    unitsSold: 521,
    revenue: 26050,
    trend: 5.4,
    rank: 5,
  },
];

const RECENT_ACTIVITY = [
  {
    id: '1',
    user: 'Sarah Chen',
    action: 'placed an order for',
    target: 'Wireless Pro Headphones',
    time: '2 min ago',
    avatar: 'SC',
    colorClass: 'avatar-indigo',
  },
  {
    id: '2',
    user: 'Marcus Johnson',
    action: 'subscribed to',
    target: 'Premium Plan',
    time: '14 min ago',
    avatar: 'MJ',
    colorClass: 'avatar-emerald',
  },
  {
    id: '3',
    user: 'Emily Rodriguez',
    action: 'left a review on',
    target: 'Ultra Comfort Sneakers',
    time: '32 min ago',
    avatar: 'ER',
    colorClass: 'avatar-amber',
  },
  {
    id: '4',
    user: 'David Kim',
    action: 'returned',
    target: 'Smart Home Hub',
    time: '1 hr ago',
    avatar: 'DK',
    colorClass: 'avatar-rose',
  },
  {
    id: '5',
    user: 'Lisa Thompson',
    action: 'added to cart',
    target: 'Organic Skincare Set',
    time: '2 hr ago',
    avatar: 'LT',
    colorClass: 'avatar-cyan',
  },
];

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: 'utility:apps' },
  { id: 'analytics', label: 'Analytics', icon: 'utility:chart' },
  { id: 'customers', label: 'Customers', icon: 'utility:groups' },
  { id: 'products', label: 'Products', icon: 'utility:package' },
  { id: 'reports', label: 'Reports', icon: 'utility:file' },
  { id: 'settings', label: 'Settings', icon: 'utility:settings' },
];

const ICON_MAP = {
  revenue: 'utility:moneybag',
  users: 'utility:groups',
  conversion: 'utility:percent',
  order: 'utility:cart',
};

function formatCurrencyShort(value) {
  return `$${(value / 1000).toFixed(1)}k`;
}

function formatCurrencyFull(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

function buildLinePath(data, key, width, height, maxValue) {
  const stepX = width / (data.length - 1);
  const points = data.map((point, index) => {
    const x = index * stepX;
    const y = height - (point[key] / maxValue) * height;
    return `${x},${y}`;
  });
  return `M ${points.join(' L ')}`;
}

function buildAreaPath(data, key, width, height, maxValue) {
  const line = buildLinePath(data, key, width, height, maxValue);
  return `${line} L ${width},${height} L 0,${height} Z`;
}

export default class AnalyticsDashboard extends LightningElement {
  @track sidebarOpen = false;
  @track activeNav = 'overview';

  kpiMetrics = KPI_METRICS.map((metric) => ({
    ...metric,
    iconName: ICON_MAP[metric.icon],
    isPositive: metric.change >= 0,
    changeAbs: Math.abs(metric.change),
    badgeClass: metric.change >= 0 ? 'badge-positive' : 'badge-negative',
  }));

  navItems = NAV_ITEMS.map((item) => ({
    ...item,
    navClass: item.id === 'overview' ? 'nav-item nav-item-active' : 'nav-item',
  }));

  topProducts = TOP_PRODUCTS.map((product) => ({
    ...product,
    revenueFormatted: formatCurrencyFull(product.revenue),
    unitsFormatted: product.unitsSold.toLocaleString(),
    isPositive: product.trend >= 0,
    trendAbs: Math.abs(product.trend),
    trendClass: product.trend >= 0 ? 'trend-positive' : 'trend-negative',
  }));

  recentActivity = RECENT_ACTIVITY;

  categoryBars = (() => {
    const maxSales = Math.max(...CATEGORY_BREAKDOWN.map((c) => c.sales));
    return CATEGORY_BREAKDOWN.map((item) => {
      const widthPercent = (item.sales / maxSales) * 100;
      return {
        ...item,
        widthPercent,
        salesLabel: formatCurrencyShort(item.sales),
        barStyle: `width: ${widthPercent}%; background-color: ${item.fill};`,
      };
    });
  })();

  trafficSources = TRAFFIC_SOURCES.map((source) => ({
    ...source,
    dotStyle: `background-color: ${source.fill};`,
  }));
  trafficTotal = TRAFFIC_SOURCES.reduce((sum, s) => sum + s.value, 0);

  revenueMonths = REVENUE_TREND.map((point) => point.month);

  chartWidth = 760;
  chartHeight = 220;

  revenueYAxis = (() => {
    const maxRevenue = Math.max(...REVENUE_TREND.map((d) => d.revenue));
    return [maxRevenue, maxRevenue * 0.75, maxRevenue * 0.5, maxRevenue * 0.25, 0].map(
      (value) => formatCurrencyShort(value)
    );
  })();

  revenueAreaPath = (() => {
    const maxValue = Math.max(...REVENUE_TREND.map((d) => d.revenue));
    return buildAreaPath(REVENUE_TREND, 'revenue', this.chartWidth, this.chartHeight, maxValue);
  })();

  revenueLinePath = (() => {
    const maxValue = Math.max(...REVENUE_TREND.map((d) => d.revenue));
    return buildLinePath(REVENUE_TREND, 'revenue', this.chartWidth, this.chartHeight, maxValue);
  })();

  visitorsAreaPath = (() => {
    const maxValue = Math.max(...REVENUE_TREND.map((d) => d.visitors));
    return buildAreaPath(REVENUE_TREND, 'visitors', this.chartWidth, this.chartHeight, maxValue);
  })();

  visitorsLinePath = (() => {
    const maxValue = Math.max(...REVENUE_TREND.map((d) => d.visitors));
    return buildLinePath(REVENUE_TREND, 'visitors', this.chartWidth, this.chartHeight, maxValue);
  })();

  donutSegments = (() => {
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    let cumulative = 0;

    return TRAFFIC_SOURCES.map((source) => {
      const length = (source.value / 100) * circumference;
      const offset = circumference - (cumulative / 100) * circumference;
      cumulative += source.value;
      return {
        ...source,
        dashArray: `${length} ${circumference - length}`,
        dashOffset: offset,
      };
    });
  })();

  handleMenuClick() {
    this.sidebarOpen = true;
  }

  handleSidebarClose() {
    this.sidebarOpen = false;
  }

  handleNavClick(event) {
    const navId = event.currentTarget.dataset.id;
    this.activeNav = navId;
    this.navItems = NAV_ITEMS.map((item) => ({
      ...item,
      navClass: item.id === navId ? 'nav-item nav-item-active' : 'nav-item',
    }));
    this.sidebarOpen = false;
  }

  handleBackdropClick() {
    this.sidebarOpen = false;
  }

  get sidebarClass() {
    return this.sidebarOpen ? 'sidebar sidebar-open' : 'sidebar';
  }

  get showBackdrop() {
    return this.sidebarOpen;
  }
}
