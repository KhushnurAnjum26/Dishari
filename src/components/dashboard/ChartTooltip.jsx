// The small box that appears when you hover over a chart.
// Recharts passes in active, payload and label; we add formatValue ourselves.
//   active      - true while the mouse is over the chart
//   payload     - the data under the mouse (an array, one item per series)
//   label       - the x-axis value, here the month
//   formatValue - function that turns the number into text, e.g. formatCurrency
function ChartTooltip({ active, payload, label, formatValue }) {
  if (!active || !payload || payload.length === 0) {
    return null
  }

  const point = payload[0]

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-md dark:border-slate-700 dark:bg-slate-900">
      <p className="text-sm font-semibold">{formatValue(point.value)}</p>
      <p className="muted text-xs">
        {point.name}, {label}
      </p>
    </div>
  )
}

export default ChartTooltip