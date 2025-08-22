import React from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'

export default function ProtectedRoute({ roles }){
  const { user } = useAuthStore()
  const authed = !!user
  if(!authed) return <Navigate to="/login" replace />
  // roles can be used here to check user.role
  return <Outlet />
}
