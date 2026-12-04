import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import ChartTooltip from './ChartTooltip'
import { formatNumber } from '../../utils/format'

const axisTick = { fill: 'var(--chart-text)', fontSize: 12 }

// Bar chart of how many orders came in each month.
// data: the same monthly list as RevenueChart; this chart reads `orders`.
function OrdersChart({ data }) {
  return (
    <div className="card">
      <h2 className="font-semibold">Orders</h2>
      <p className="muted text-sm">Orders per month</p>

      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={axisTick} />
            {/* ticks sets the axis numbers ourselves, so they are round: 0, 50, 100... */}
            <YAxis tickLine={false} axisLine={false} tick={axisTick} width={36} ticks={[0, 50, 100, 150, 200, 250]} />
            <Tooltip
              content={<ChartTooltip formatValue={formatNumber} />}
              cursor={{ fill: 'var(--chart-grid)', fillOpacity: 0.5 }}
            />
            {/* radius rounds the top corners; maxBarSize keeps bars thin */}
            <Bar dataKey="orders" name="Orders" fill="var(--chart-accent)" radius={[4, 4, 0, 0]} maxBarSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default OrdersChart