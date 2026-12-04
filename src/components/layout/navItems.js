import { LayoutDashboard, Users, Package, ShoppingCart, Settings } from 'lucide-react'

// The app's pages. Sidebar uses this list for its links,
// and Navbar uses it to show the current page's title.
const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Users', path: '/users', icon: Users },
  { label: 'Products', path: '/products', icon: Package },
  { label: 'Orders', path: '/orders', icon: ShoppingCart },
  { label: 'Settings', path: '/settings', icon: Settings },
]

export default navItems