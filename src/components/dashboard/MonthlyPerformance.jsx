// A list of progress bars, e.g. "Revenue target: 90%".
// goals: [{ label: 'Revenue target', percent: 90, detail: '৳5,86,000 of ৳6,50,000' }, ...]
function MonthlyPerformance({ goals }) {
  return (
    <div className="card">
      <h2 className="font-semibold">Performance</h2>
      <p className="muted text-sm">November targets and current health</p>

      <div className="mt-5 space-y-5">
        {goals.map((goal) => (
          <div key={goal.label}>
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-medium">{goal.label}</span>
              <span className="font-semibold">{goal.percent}%</span>
            </div>

            {/* The grey track, with a green bar inside it as wide as the percent (never past 100%) */}
            <div className="mt-2 h-2 rounded-full bg-slate-100 dark:bg-slate-700">
              <div
                className="h-2 rounded-full bg-emerald-600 dark:bg-emerald-500"
                style={{ width: `${Math.min(goal.percent, 100)}%` }}
              />
            </div>

            <p className="muted mt-1 text-xs">{goal.detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MonthlyPerformance