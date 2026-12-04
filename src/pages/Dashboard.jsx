import { Wallet, ShoppingCart, Users, Package } from 'lucide-react'
import useDashboard from '../hooks/useDashboard'
import { monthlySales, monthlyTargets } from '../data/analytics'
import StatCard from '../components/common/StatCard'
import RevenueChart from '../components/dashboard/RevenueChart'
import OrdersChart from '../components/dashboard/OrdersChart'
import RecentOrders from '../components/dashboard/RecentOrders'
import MonthlyPerformance from '../components/dashboard/MonthlyPerformance'
import { formatCurrency, formatNumber, getPercent, getPercentChange } from '../utils/format'

function Dashboard() {
  const { users, products, orders, settings } = useDashboard()

  // ---------- Numbers from the sales history (fixed demo data) ----------

  // The last two months in the list: November and October
  const thisMonth = monthlySales[monthlySales.length - 1]
  const lastMonth = monthlySales[monthlySales.length - 2]

  // reduce adds up every month's revenue, starting from 0
  const totalRevenue = monthlySales.reduce((total, month) => total + month.revenue, 0)
  const totalOrders = monthlySales.reduce((total, month) => total + month.orders, 0)

  const revenueChange = getPercentChange(thisMonth.revenue, lastMonth.revenue)
  const ordersChange = getPercentChange(thisMonth.orders, lastMonth.orders)

  // ---------- Numbers from the live data (change when you edit things) ----------

  const activeUsers = users.filter((user) => user.status === 'Active').length
  const productsToRestock = products.filter((product) => product.stock <= settings.lowStockLimit).length
  const completedOrders = orders.filter((order) => order.status === 'Completed').length
  const productsInStock = products.filter((product) => product.stock > 0).length

  // The 5 newest orders. [...orders] makes a copy, because sort() changes the array it sorts.
  const recentOrders = [...orders].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)

  // The progress bars in the Performance card
  const goals = [
    {
      label: 'Revenue target',
      percent: getPercent(thisMonth.revenue, monthlyTargets.revenue),
      detail: `${formatCurrency(thisMonth.revenue)} of ${formatCurrency(monthlyTargets.revenue)}`,
    },
    {
      label: 'Orders target',
      percent: getPercent(thisMonth.orders, monthlyTargets.orders),
      detail: `${thisMonth.orders} of ${monthlyTargets.orders} orders`,
    },
    {
      label: 'Orders completed',
      percent: getPercent(completedOrders, orders.length),
      detail: `${completedOrders} of ${orders.length} recent orders`,
    },
    {
      label: 'Active users',
      percent: getPercent(activeUsers, users.length),
      detail: `${activeUsers} of ${users.length} users`,
    },
    {
      label: 'Products in stock',
      percent: getPercent(productsInStock, products.length),
      detail: `${productsInStock} of ${products.length} products`,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Four summary cards: 1 column on phones, 2 on tablets, 4 on large screens */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Revenue (12 months)"
          value={formatCurrency(totalRevenue)}
          icon={Wallet}
          change={revenueChange}
          note="vs last month"
        />
        <StatCard
          title="Orders (12 months)"
          value={formatNumber(totalOrders)}
          icon={ShoppingCart}
          change={ordersChange}
          note="vs last month"
        />
        <StatCard title="Users" value={users.length} icon={Users} note={`${activeUsers} active`} />
        <StatCard
          title="Products"
          value={products.length}
          icon={Package}
          note={`${productsToRestock} need restocking`}
        />
      </div>

      {/* Charts: revenue takes 2 of 3 columns on large screens */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <RevenueChart data={monthlySales} />
        <OrdersChart data={monthlySales} />
      </div>

      {/* Recent orders and performance */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <RecentOrders orders={recentOrders} />
        <MonthlyPerformance goals={goals} />
      </div>
    </div>
  )
}

export default Dashboard