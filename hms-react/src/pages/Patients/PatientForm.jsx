import React, { useState } from 'react'
import usePatients from '../../store/entities/patientStore'
import Button from '../../components/ui/Button'

export default function PatientForm(){
  const { add } = usePatients()
  const [form, setForm] = useState({ name:'', gender:'Male', age:'' })

  const onSubmit = (e)=>{
    e.preventDefault()
    const payload = { ...form, id: Math.random().toString(36).slice(2,8), createdAt: Date.now() }
    add(payload)
    alert('Patient created!')
    history.back()
  }

  return (
    <div className="card" style={{maxWidth:520}}>
      <h3>Create Patient</h3>
      <form onSubmit={onSubmit}>
        <label>Name</label>
        <input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <label style={{marginTop:8}}>Gender</label>
        <select className="input" value={form.gender} onChange={e=>setForm({...form, gender:e.target.value})}>
          <option>Male</option><option>Female</option><option>Other</option>
        </select>
        <label style={{marginTop:8}}>Age</label>
        <input className="input" type="number" value={form.age} onChange={e=>setForm({...form, age:e.target.value})} />
        <Button style={{marginTop:12}}>Save</Button>
      </form>
    </div>
  )
}
