import { NavLink } from 'react-router'
import { LayoutDashboard, Users, Package, ShoppingCart, Settings } from 'lucide-react'

// The links shown in the sidebar
const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Users', path: '/users', icon: Users },
  { label: 'Products', path: '/products', icon: Package },
  { label: 'Orders', path: '/orders', icon: ShoppingCart },
  { label: 'Settings', path: '/settings', icon: Settings },
]

// Tailwind classes for the links
const baseLinkClasses = 'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors'
const activeLinkClasses = 'bg-emerald-600 text-white'
const inactiveLinkClasses = 'hover:bg-slate-800 hover:text-white'

// Picks the classes for one link: green if it's the current page
function getLinkClasses({ isActive }) {
  if (isActive) {
    return `${baseLinkClasses} ${activeLinkClasses}`
  }
  return `${baseLinkClasses} ${inactiveLinkClasses}`
}

function Sidebar() {
  return (
    <aside className="hidden md:flex fixed inset-y-0 left-0 w-64 flex-col bg-slate-900 text-slate-300">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-slate-800">
        <h2 className="text-xl font-bold text-white">Dishari</h2>
        <p className="text-xs text-slate-400">Admin Dashboard</p>
      </div>

      {/* Links */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={getLinkClasses}
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar