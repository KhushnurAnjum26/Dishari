import { useLocation } from 'react-router'
import { Menu, Sun, Moon, Bell } from 'lucide-react'
import navItems from './navItems'
import useDashboard from '../../hooks/useDashboard'
import { getInitials } from '../../utils/format'

// The bar across the top of every page.
// Props:
//   onMenuClick - function that opens the sidebar on phones
function Navbar({ onMenuClick }) {
  const location = useLocation()
  const { settings, toggleTheme } = useDashboard()

  // Find the page whose path matches the current URL, to show its name
  const currentPage = navItems.find((item) => item.path === location.pathname)
  const pageTitle = currentPage ? currentPage.label : 'Page not found'

  const isDark = settings.theme === 'dark'

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 md:px-6 dark:border-slate-700 dark:bg-slate-800">
      {/* Menu button: phones only */}
      <button type="button" onClick={onMenuClick} className="icon-btn md:hidden" aria-label="Open menu">
        <Menu size={20} />
      </button>

      <h1 className="text-lg font-semibold">{pageTitle}</h1>

      {/* ml-auto pushes everything after this point to the right */}
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          className="icon-btn"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button type="button" className="icon-btn relative" aria-label="Notifications">
          <Bell size={20} />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* Admin avatar and name (name hidden on small screens) */}
        <div className="flex items-center gap-3 pl-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white">
            {getInitials(settings.name)}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm leading-tight font-medium">{settings.name}</p>
            <p className="muted text-xs leading-tight">{settings.email}</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar