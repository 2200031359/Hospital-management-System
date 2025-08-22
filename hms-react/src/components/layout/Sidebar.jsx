import React from 'react'
import { NavLink } from 'react-router-dom'

const NavItem = ({ to, children }) => (
  <NavLink
    to={to}
    className={({isActive}) => 'block px-3 py-2 rounded ' + (isActive ? 'bg-[#eef2ff]' : '')}
  >
    {children}
  </NavLink>
)

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 style={{marginBottom:12}}>🏥 HMS</h2>
      <nav>
        <NavItem to="/">Dashboard</NavItem>
        <NavItem to="/patients">Patients</NavItem>
        <NavItem to="/appointments">Appointments</NavItem>
      </nav>
    </aside>
  )
}
