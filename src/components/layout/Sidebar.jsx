import { NavLink } from 'react-router'
import { X } from 'lucide-react'
import navItems from './navItems'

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

// The sidebar is always visible on desktop.
// On phones it slides in from the left when isOpen is true.
// Props:
//   isOpen  - true when the mobile menu should show
//   onClose - function that closes the mobile menu
function Sidebar({ isOpen, onClose }) {
  // On phones, move the sidebar off screen (-translate-x-full) unless it's open.
  // From medium screens up (md:), always show it (md:translate-x-0).
  const slideClass = isOpen ? 'translate-x-0' : '-translate-x-full'

  return (
    <>
      {/* Dark background behind the open menu on phones. Clicking it closes the menu. */}
      {isOpen && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={onClose} />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-slate-900 text-slate-300 transition-transform md:translate-x-0 ${slideClass}`}
      >
        {/* Logo, plus a close button that only shows on phones */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
          <div>
            <p className="text-xl font-bold text-white">Dishari</p>
            <p className="text-xs text-slate-400">Admin Dashboard</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white md:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={getLinkClasses}
                onClick={onClose}
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        {/* Reminder that this is a demo */}
        <p className="border-t border-slate-800 px-6 py-4 text-xs text-slate-500">
          Demo app · data is saved in this browser
        </p>
      </aside>
    </>
  )
}

export default Sidebar