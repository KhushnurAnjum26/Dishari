import { useState } from 'react'
import { Outlet } from 'react-router'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

// The frame shared by every page: sidebar on the left, navbar on top,
// and the current page (the Outlet) below the navbar.
function DashboardLayout() {
  // Is the mobile menu open? Starts closed.
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* md:ml-64 leaves room for the 256px-wide sidebar on desktop */}
      <div className="md:ml-64">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout