import { useState } from 'react'
import useDashboard from '../hooks/useDashboard'
import { orderStatuses } from '../data/orders'
import PageHeader from '../components/common/PageHeader'
import SearchBar from '../components/common/SearchBar'
import StatusBadge from '../components/common/StatusBadge'
import { formatCurrency, formatDate } from '../utils/format'

// The tabs above the table: "All" plus one per status
const tabs = ['All', ...orderStatuses]

const baseTabClasses = 'shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors'
const activeTabClasses = 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
const inactiveTabClasses = 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100'

function Orders() {
  const { orders, updateOrderStatus } = useDashboard()

  const [activeTab, setActiveTab] = useState('All')
  const [search, setSearch] = useState('')

  // How many orders have a given status ("All" counts every order)
  function countOrders(status) {
    if (status === 'All') {
      return orders.length
    }
    return orders.filter((order) => order.status === status).length
  }

  const searchText = search.toLowerCase()

  const visibleOrders = orders
    .filter((order) => activeTab === 'All' || order.status === activeTab)
    .filter(
      (order) =>
        order.id.toLowerCase().includes(searchText) || order.customer.toLowerCase().includes(searchText),
    )
    .sort((a, b) => b.date.localeCompare(a.date)) // newest first

  return (
    <div className="space-y-6">
      <PageHeader description="Track recent orders and update their status." />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Status tabs. overflow-x-auto lets them scroll on narrow phones. */}
        <div className="flex gap-1 overflow-x-auto rounded-xl bg-slate-200/70 p-1 dark:bg-slate-800">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`${baseTabClasses} ${activeTab === tab ? activeTabClasses : inactiveTabClasses}`}
            >
              {tab} <span className="muted ml-1 text-xs">{countOrders(tab)}</span>
            </button>
          ))}
        </div>

        <SearchBar value={search} onChange={setSearch} placeholder="Search order ID or customer" />
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Date</th>
              <th className="text-right">Items</th>
              <th className="text-right">Amount</th>
              <th>Status</th>
              <th>Update status</th>
            </tr>
          </thead>
          <tbody>
            {visibleOrders.map((order) => (
              <tr key={order.id}>
                <td className="font-medium">{order.id}</td>
                <td>{order.customer}</td>
                <td className="muted">{formatDate(order.date)}</td>
                <td className="text-right">{order.items}</td>
                <td className="text-right">{formatCurrency(order.amount)}</td>
                <td>
                  <StatusBadge status={order.status} />
                </td>
                <td>
                  <select
                    value={order.status}
                    onChange={(event) => updateOrderStatus(order.id, event.target.value)}
                    className="input w-36 py-1.5"
                    aria-label={`Change status of ${order.id}`}
                  >
                    {orderStatuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}

            {visibleOrders.length === 0 && (
              <tr>
                <td colSpan={7} className="muted py-10 text-center">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Orders