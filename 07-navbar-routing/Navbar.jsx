import { NavLink } from 'react-router-dom'

// NavLink tells us if the link is active, so we can highlight the current page
function getLinkStyle({ isActive }) {
  return { fontWeight: isActive ? 'bold' : 'normal', marginRight: '10px' }
}

export default function Navbar() {
  return (
    <nav>
      <NavLink to="/" end style={getLinkStyle}>Home</NavLink>
      <NavLink to="/courses" style={getLinkStyle}>Courses</NavLink>
      <NavLink to="/contact" style={getLinkStyle}>Contact</NavLink>
    </nav>
  )
}
