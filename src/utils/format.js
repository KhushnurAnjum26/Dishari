// Small helper functions used on many pages.
// Each one takes a value and returns it as display-ready text.

// The Intl formatters are created once and reused, because creating them is slow.
const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'BDT',
  currencyDisplay: 'narrowSymbol',
  maximumFractionDigits: 0,
})

const compactFormatter = new Intl.NumberFormat('en-IN', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

const numberFormatter = new Intl.NumberFormat('en-IN')

// timeZone 'UTC' stops dates from shifting by a day in some time zones
const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

// 452000 -> "৳4,52,000"
export function formatCurrency(amount) {
  return currencyFormatter.format(amount)
}

// 452000 -> "৳4.5L" (short form for chart axes)
export function formatCompactCurrency(amount) {
  return '৳' + compactFormatter.format(amount)
}

// 1983 -> "1,983"
export function formatNumber(value) {
  return numberFormatter.format(value)
}

// "2026-11-28" -> "28 Nov 2026"
export function formatDate(dateText) {
  return dateFormatter.format(new Date(dateText))
}

// "Nusrat Jahan" -> "NJ"
export function getInitials(name) {
  return name
    .split(' ')
    .filter((word) => word !== '')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

// Today's date as "2026-12-01", the format our data uses
export function getTodayDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// What percentage `part` is of `whole`, rounded: (3, 4) -> 75
export function getPercent(part, whole) {
  if (whole === 0) {
    return 0
  }
  return Math.round((part / whole) * 100)
}

// Percentage change between two numbers, one decimal: (586000, 547000) -> 7.1
export function getPercentChange(current, previous) {
  if (previous === 0) {
    return 0
  }
  return Math.round(((current - previous) / previous) * 1000) / 10
}