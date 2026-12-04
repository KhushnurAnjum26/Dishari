import { useContext } from 'react'
import DashboardContext from '../context/DashboardContext'

// Any component can call useDashboard() to get the shared data and actions:
// const { users, addUser } = useDashboard()
function useDashboard() {
  const value = useContext(DashboardContext)

  if (value === null) {
    throw new Error('useDashboard must be used inside <DashboardProvider>')
  }

  return value
}

export default useDashboard