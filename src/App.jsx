import { Route, Routes } from 'react-router'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import Products from './pages/Products'
import Settings from './pages/Settings'
import Users from './pages/Users'



function App() {
  return (
    <Routes>
      <Route path="/" element ={<Dashboard/>}/>
      <Route path="/orders" element ={<Orders/>}/>
      <Route path="/products" element ={<Products/>}/>
      <Route path="/settings" element ={<Settings/>}/>
      <Route path="/users" element ={<Users/>}/>

    </Routes>
  )
}

export default App