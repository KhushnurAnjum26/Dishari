import { createContext } from 'react'

// A "context" is a box of data that any component can read, without passing
// props through every level. DashboardProvider fills it; useDashboard reads it.
const DashboardContext = createContext(null)

export default DashboardContext