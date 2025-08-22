import { create } from 'zustand'

const useAuthStore = create((set)=> ({
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  login: (payload)=>{
    localStorage.setItem('token', 'mock-token')
    localStorage.setItem('user', JSON.stringify(payload))
    set({ user: payload })
  },
  logout: ()=>{
    localStorage.removeItem('token'); localStorage.removeItem('user'); set({ user: null })
    location.href = '/login'
  }
}))

export default useAuthStore
