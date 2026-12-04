import { useState } from 'react'
import { Sun, Moon, RotateCcw } from 'lucide-react'
import useDashboard from '../hooks/useDashboard'
import ConfirmModal from '../components/common/ConfirmModal'
import { getInitials } from '../utils/format'

const lowStockOptions = [5, 10, 20]

const baseThemeClasses = 'flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-colors'
const activeThemeClasses = 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:border-emerald-500 dark:bg-emerald-500/10 dark:text-emerald-400'
const inactiveThemeClasses = 'border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-700'

function Settings() {
  const { settings, updateSettings, resetDemoData } = useDashboard()

  // The profile form keeps its own copy until Save is clicked
  const [name, setName] = useState(settings.name)
  const [email, setEmail] = useState(settings.email)
  const [profileMessage, setProfileMessage] = useState('')

  const [isResetOpen, setIsResetOpen] = useState(false)
  const [resetMessage, setResetMessage] = useState('')

  function handleProfileSubmit(event) {
    event.preventDefault()

    if (name.trim() === '' || !email.includes('@')) {
      setProfileMessage('Please enter a name and a valid email.')
      return
    }

    updateSettings({ name: name.trim(), email: email.trim() })
    setProfileMessage('Profile saved.')
  }

  function handleConfirmReset() {
    resetDemoData()
    setIsResetOpen(false)
    setResetMessage('Demo data has been reset.')
  }

  function getThemeClasses(theme) {
    const isSelected = settings.theme === theme
    return `${baseThemeClasses} ${isSelected ? activeThemeClasses : inactiveThemeClasses}`
  }

  return (
    <div className="max-w-3xl space-y-6">
      {/* ---------- Profile ---------- */}
      <section className="card">
        <h2 className="font-semibold">Admin profile</h2>
        <p className="muted text-sm">Shown in the top bar.</p>

        <form onSubmit={handleProfileSubmit} className="mt-5 space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-lg font-semibold text-white">
              {getInitials(name || '?')}
            </div>
            <p className="muted text-sm">Your initials are used as your avatar.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="settings-name" className="label">
                Name
              </label>
              <input
                id="settings-name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  setProfileMessage('')
                }}
                className="input"
              />
            </div>
            <div>
              <label htmlFor="settings-email" className="label">
                Email
              </label>
              <input
                id="settings-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setProfileMessage('')
                }}
                className="input"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button type="submit" className="btn-primary">
              Save profile
            </button>
            {profileMessage && <p className="muted text-sm">{profileMessage}</p>}
          </div>
        </form>
      </section>

      {/* ---------- Appearance ---------- */}
      <section className="card">
        <h2 className="font-semibold">Appearance</h2>
        <p className="muted text-sm">Choose how the dashboard looks. You can also use the button in the top bar.</p>

        <div className="mt-5 flex gap-3">
          <button type="button" onClick={() => updateSettings({ theme: 'light' })} className={getThemeClasses('light')}>
            <Sun size={18} />
            Light
          </button>
          <button type="button" onClick={() => updateSettings({ theme: 'dark' })} className={getThemeClasses('dark')}>
            <Moon size={18} />
            Dark
          </button>
        </div>
      </section>

      {/* ---------- Preferences ---------- */}
      <section className="card">
        <h2 className="font-semibold">Preferences</h2>

        <div className="mt-5 max-w-xs">
          <label htmlFor="settings-low-stock" className="label">
            Low stock warning
          </label>
          <select
            id="settings-low-stock"
            value={settings.lowStockLimit}
            onChange={(event) => updateSettings({ lowStockLimit: Number(event.target.value) })}
            className="input"
          >
            {lowStockOptions.map((option) => (
              <option key={option} value={option}>
                {option} items or fewer
              </option>
            ))}
          </select>
          <p className="muted mt-1 text-xs">Products at or below this number are marked low stock.</p>
        </div>
      </section>

      {/* ---------- Demo data ---------- */}
      <section className="card">
        <h2 className="font-semibold">Demo data</h2>
        <p className="muted text-sm">
          This is a frontend demo. Your changes are saved in this browser's localStorage, not in a real database.
          Resetting brings back the original users, products and orders.
        </p>

        <div className="mt-5 flex items-center gap-4">
          <button type="button" onClick={() => setIsResetOpen(true)} className="btn-secondary">
            <RotateCcw size={16} />
            Reset demo data
          </button>
          {resetMessage && <p className="muted text-sm">{resetMessage}</p>}
        </div>
      </section>

      {isResetOpen && (
        <ConfirmModal
          title="Reset demo data?"
          message="All users, products and orders go back to the original demo data. Your profile and theme stay the same."
          confirmLabel="Reset"
          onConfirm={handleConfirmReset}
          onCancel={() => setIsResetOpen(false)}
        />
      )}
    </div>
  )
}

export default Settings