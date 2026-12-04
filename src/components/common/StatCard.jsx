import { TrendingUp, TrendingDown } from 'lucide-react'

// One summary box on the Dashboard, such as "Total revenue".
// Props:
//   title  - the label, e.g. "Revenue"
//   value  - the big number, already formatted, e.g. "৳4,52,000"
//   icon   - a Lucide icon component, e.g. Wallet
//   change - optional: percent change from last month, e.g. 7.1 or -2.3
//   note   - optional: one short line under the number
function StatCard({ title, value, icon: Icon, change, note }) {
  const hasChange = change !== undefined
  const isUp = change >= 0

  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <p className="muted text-sm">{title}</p>
          <p className="mt-2 text-2xl font-bold">{value}</p>
        </div>
        <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
          <Icon size={20} />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-xs">
        {hasChange && (
          <span
            className={`inline-flex items-center gap-1 font-medium ${
              isUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
            }`}
          >
            {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {isUp ? '+' : ''}
            {change}%
          </span>
        )}
        {note && <span className="muted">{note}</span>}
      </div>
    </div>
  )
}

export default StatCard