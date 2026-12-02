// Recent orders. The admin can change an order's status on the Orders page.
// Dates use the "YYYY-MM-DD" format so they sort correctly as text.
const orders = [
  { id: 'ORD-1018', customer: 'Raisa Kabir', date: '2026-11-30', items: 2, amount: 3300, status: 'Pending' },
  { id: 'ORD-1017', customer: 'Tanvir Hasan', date: '2026-11-29', items: 1, amount: 5200, status: 'Pending' },
  { id: 'ORD-1016', customer: 'Mim Sultana', date: '2026-11-28', items: 3, amount: 4250, status: 'Completed' },
  { id: 'ORD-1015', customer: 'Arif Hossain', date: '2026-11-27', items: 1, amount: 8500, status: 'Pending' },
  { id: 'ORD-1014', customer: 'Imran Chowdhury', date: '2026-11-25', items: 4, amount: 6780, status: 'Completed' },
  { id: 'ORD-1013', customer: 'Mahmudul Karim', date: '2026-11-24', items: 2, amount: 2800, status: 'Cancelled' },
  { id: 'ORD-1012', customer: 'Farzana Akter', date: '2026-11-22', items: 1, amount: 1650, status: 'Completed' },
  { id: 'ORD-1011', customer: 'Raisa Kabir', date: '2026-11-20', items: 2, amount: 4900, status: 'Completed' },
  { id: 'ORD-1010', customer: 'Tasnim Rahman', date: '2026-11-18', items: 5, amount: 7350, status: 'Completed' },
  { id: 'ORD-1009', customer: 'Tanvir Hasan', date: '2026-11-15', items: 1, amount: 2450, status: 'Cancelled' },
  { id: 'ORD-1008', customer: 'Mim Sultana', date: '2026-11-12', items: 3, amount: 5630, status: 'Completed' },
  { id: 'ORD-1007', customer: 'Arif Hossain', date: '2026-11-10', items: 2, amount: 3600, status: 'Pending' },
  { id: 'ORD-1006', customer: 'Imran Chowdhury', date: '2026-11-07', items: 1, amount: 3650, status: 'Completed' },
  { id: 'ORD-1005', customer: 'Mahmudul Karim', date: '2026-11-05', items: 2, amount: 1900, status: 'Completed' },
  { id: 'ORD-1004', customer: 'Farzana Akter', date: '2026-11-03', items: 6, amount: 9840, status: 'Completed' },
  { id: 'ORD-1003', customer: 'Raisa Kabir', date: '2026-11-02', items: 1, amount: 950, status: 'Cancelled' },
  { id: 'ORD-1002', customer: 'Tasnim Rahman', date: '2026-11-01', items: 2, amount: 6150, status: 'Completed' },
  { id: 'ORD-1001', customer: 'Arif Hossain', date: '2026-10-30', items: 3, amount: 4700, status: 'Completed' },
]

// The statuses an order can have
export const orderStatuses = ['Pending', 'Completed', 'Cancelled']

export default orders