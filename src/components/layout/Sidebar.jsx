import { Outlet } from 'react-router'
import Sidebar from './Sidebar'

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar />
      <main className="md:ml-64">
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout