import React from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Shell({ children }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <Topbar />
      <main className="main">{children}</main>
    </div>
  )
}
