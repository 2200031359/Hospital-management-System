import React, { useState } from 'react'
import useAppointments from '../../store/entities/appointmentStore'
import Button from '../../components/ui/Button'

export default function AppointmentForm(){
  const { add } = useAppointments()
  const [form, setForm] = useState({ patient:'', doctor:'', time:'' })

  const onSubmit = (e)=>{
    e.preventDefault()
    const payload = { ...form, id: Math.random().toString(36).slice(2,8), status:'Pending' }
    add(payload)
    alert('Appointment created!')
    history.back()
  }

  return (
    <div className="card" style={{maxWidth:520}}>
      <h3>New Appointment</h3>
      <form onSubmit={onSubmit}>
        <label>Patient</label>
        <input className="input" value={form.patient} onChange={e=>setForm({...form, patient:e.target.value})} />
        <label style={{marginTop:8}}>Doctor</label>
        <input className="input" value={form.doctor} onChange={e=>setForm({...form, doctor:e.target.value})} />
        <label style={{marginTop:8}}>Time</label>
        <input className="input" type="datetime-local" value={form.time} onChange={e=>setForm({...form, time:e.target.value})} />
        <Button style={{marginTop:12}}>Save</Button>
      </form>
    </div>
  )
}
