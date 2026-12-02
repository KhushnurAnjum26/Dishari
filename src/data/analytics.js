// Sales history for the charts: one row per month, Dec 2025 to Nov 2026.
// This is fixed demo data. It doesn't change when you edit orders.
export const monthlySales = [
  { month: 'Dec', revenue: 385000, orders: 142 },
  { month: 'Jan', revenue: 342000, orders: 128 },
  { month: 'Feb', revenue: 368000, orders: 135 },
  { month: 'Mar', revenue: 410000, orders: 151 },
  { month: 'Apr', revenue: 398000, orders: 147 },
  { month: 'May', revenue: 445000, orders: 163 },
  { month: 'Jun', revenue: 472000, orders: 170 },
  { month: 'Jul', revenue: 455000, orders: 166 },
  { month: 'Aug', revenue: 498000, orders: 181 },
  { month: 'Sep', revenue: 523000, orders: 190 },
  { month: 'Oct', revenue: 547000, orders: 201 },
  { month: 'Nov', revenue: 586000, orders: 212 },
]

// Targets the business set for each month
export const monthlyTargets = {
  revenue: 650000,
  orders: 240,
}