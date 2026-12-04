import { Link } from 'react-router'
import StatusBadge from '../common/StatusBadge'
import { formatCurrency, formatDate } from '../../utils/format'

// A short table of the newest orders, with a link to the full Orders page.
// orders: the list to show (the Dashboard passes the 5 newest)
function RecentOrders({ orders }) {
  return (
    <div className="card p-0 lg:col-span-2">
      <div className="flex items-center justify-between p-5 pb-3">
        <div>
          <h2 className="font-semibold">Recent transactions</h2>
          <p className="muted text-sm">The 5 newest orders</p>
        </div>
        <Link to="/orders" className="text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400">
          View all
        </Link>
      </div>

      {/* overflow-x-auto lets the table scroll sideways on small screens */}
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="font-medium">{order.id}</td>
                <td>{order.customer}</td>
                <td className="muted">{formatDate(order.date)}</td>
                <td>{formatCurrency(order.amount)}</td>
                <td>
                  <StatusBadge status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default RecentOrders