import { useEffect } from 'react'
import DashboardContext from './DashboardContext'
import useLocalStorage from '../hooks/useLocalStorage'
import startingUsers from '../data/users'
import startingProducts from '../data/products'
import startingOrders from '../data/orders'
import { getTodayDate } from '../utils/format'

const defaultSettings = {
  name: 'Admin User',
  email: 'admin@dishari.com',
  theme: 'light',
  lowStockLimit: 10,
}

// Holds all the app's data in one place and shares it with every page.
// It wraps the whole app in main.jsx, so every component can use useDashboard().
function DashboardProvider({ children }) {
  // Each piece of data is saved in localStorage under its own name
  const [users, setUsers] = useLocalStorage('dishari-users', startingUsers)
  const [products, setProducts] = useLocalStorage('dishari-products', startingProducts)
  const [orders, setOrders] = useLocalStorage('dishari-orders', startingOrders)
  const [savedSettings, setSavedSettings] = useLocalStorage('dishari-settings', defaultSettings)

  // Fill in any setting that is missing from an older saved copy
  const settings = { ...defaultSettings, ...savedSettings }

  // Dark mode: add the "dark" class to <html> when the theme is dark, remove it otherwise
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark')
  }, [settings.theme])

  // ---------- Users ----------

  function addUser(newUser) {
    const user = { ...newUser, id: Date.now(), joined: getTodayDate() }
    setUsers([...users, user])
  }

  function updateUser(updatedUser) {
    setUsers(users.map((user) => (user.id === updatedUser.id ? updatedUser : user)))
  }

  function deleteUser(userId) {
    setUsers(users.filter((user) => user.id !== userId))
  }

  // ---------- Products ----------

  function addProduct(newProduct) {
    const product = { ...newProduct, id: Date.now() }
    setProducts([...products, product])
  }

  function updateProduct(updatedProduct) {
    setProducts(products.map((product) => (product.id === updatedProduct.id ? updatedProduct : product)))
  }

  function deleteProduct(productId) {
    setProducts(products.filter((product) => product.id !== productId))
  }

  // ---------- Orders ----------

  function updateOrderStatus(orderId, newStatus) {
    setOrders(orders.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order)))
  }

  // ---------- Settings ----------

  function updateSettings(changes) {
    setSavedSettings({ ...settings, ...changes })
  }

  function toggleTheme() {
    const newTheme = settings.theme === 'dark' ? 'light' : 'dark'
    updateSettings({ theme: newTheme })
  }

  // Puts users, products and orders back to the starting demo data
  function resetDemoData() {
    setUsers(startingUsers)
    setProducts(startingProducts)
    setOrders(startingOrders)
  }

  // Everything that components can read with useDashboard()
  const value = {
    users,
    products,
    orders,
    settings,
    addUser,
    updateUser,
    deleteUser,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    updateSettings,
    toggleTheme,
    resetDemoData,
  }

  return <DashboardContext value={value}>{children}</DashboardContext>
}

export default DashboardProvider