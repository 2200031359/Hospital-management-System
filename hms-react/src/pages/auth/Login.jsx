import React, { useState } from 'react'
import { Auth } from '../../services/api'
import useAuthStore from '../../store/authStore'

export default function Login(){
  const { login } = useAuthStore()
  const [form, setForm] = useState({ email:'admin@hms.test', password:'admin123' })
  const [error, setError] = useState('')

  const onSubmit = async (e)=>{
    e.preventDefault()
    setError('')
    try{
      const { token, user } = await Auth.login(form)
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      login(user)
      location.href = '/'
    }catch(e){
      setError(e?.response?.data?.message || 'Login failed')
    }
  }
  return (
    <div style={{maxWidth:360, margin:'64px auto'}} className="card">
      <h2>Login</h2>
      <form onSubmit={onSubmit}>
        <label>Email</label>
        <input className="input" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <label style={{marginTop:8}}>Password</label>
        <input type="password" className="input" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        {error && <div style={{color:'crimson', marginTop:8}}>{error}</div>}
        <button className="btn" style={{marginTop:12, width:'100%'}}>Sign in</button>
      </form>
      <p style={{marginTop:8, fontSize:12, opacity:.7}}>Tip: seed and use admin@hms.test / admin123</p>
    </div>
  )
}
