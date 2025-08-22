import React from 'react'
import useAuthStore from '../../store/authStore'

export default function Topbar() {
  const { user, logout } = useAuthStore()
  return (
    <header className="topbar">
      <strong style={{flex:1}}>Welcome {user?.name || 'Guest'}</strong>
      {user ? <button className="btn" onClick={logout}>Logout</button> : null}
    </header>
  )
}
