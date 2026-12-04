import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import DashboardProvider from './context/DashboardProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* DashboardProvider shares users, products, orders and settings with every page */}
      <DashboardProvider>
        <App />
      </DashboardProvider>
    </BrowserRouter>
  </StrictMode>,
)