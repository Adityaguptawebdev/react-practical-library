import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'

export default function Layout() {
  return (
    <div>
      <Navbar />
      {/* The selected page is shown in place of Outlet */}
      <Outlet />
    </div>
  )
}
