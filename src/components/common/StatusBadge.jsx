// A small colored label for a status, e.g. "Active" in green.
// The colors for each status live in this one object, so every page matches.
const badgeColors = {
  // Good: green
  Active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
  Completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
  'In stock': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',

  // Needs attention: amber
  Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
  'Low stock': 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',

  // Problem: red
  Cancelled: 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400',
  'Out of stock': 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400',

  // Neutral: grey
  Inactive: 'bg-slate-100 text-slate-600 dark:bg-slate-500/20 dark:text-slate-300',
}

function StatusBadge({ status }) {
  // Use grey if we get a status we don't know
  const colors = badgeColors[status] || badgeColors.Inactive

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${colors}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

export default StatusBadge