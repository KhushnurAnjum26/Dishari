import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import ChartTooltip from './ChartTooltip'
import { formatCurrency, formatCompactCurrency } from '../../utils/format'

// Axis text style, shared by both axes. The color comes from index.css,
// so it changes automatically in dark mode.
const axisTick = { fill: 'var(--chart-text)', fontSize: 12 }

// Line chart of monthly revenue, with a light shaded area under the line.
// data: [{ month: 'Dec', revenue: 385000, orders: 142 }, ...]
function RevenueChart({ data }) {
  return (
    <div className="card lg:col-span-2">
      <h2 className="font-semibold">Revenue</h2>
      <p className="muted text-sm">Monthly, Dec 2025 to Nov 2026</p>

      {/* The chart needs a parent with a fixed height: h-72 is 288px */}
      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={axisTick} />
            <YAxis
              tickFormatter={formatCompactCurrency}
              tickLine={false}
              axisLine={false}
              tick={axisTick}
              width={56}
            />
            <Tooltip
              content={<ChartTooltip formatValue={formatCurrency} />}
              cursor={{ stroke: 'var(--chart-text)', strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="var(--chart-accent)"
              strokeWidth={2}
              fill="var(--chart-accent)"
              fillOpacity={0.1}
              activeDot={{ r: 5, strokeWidth: 2, stroke: 'var(--chart-surface)', fill: 'var(--chart-accent)' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default RevenueChart