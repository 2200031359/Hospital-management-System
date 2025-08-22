import React, { useEffect, useState } from 'react'
import usePatients from '../../store/entities/patientStore'
import DataTable from '../../components/ui/DataTable'
import Button from '../../components/ui/Button'
import { formatDate } from '../../utils/format'

const columns = [
  { key:'id', title:'ID' },
  { key:'name', title:'Name' },
  { key:'gender', title:'Gender' },
  { key:'age', title:'Age' },
  { key:'createdAt', title:'Created', render:(v)=> formatDate(v) },
]

export default function PatientList(){
  const { items, set } = usePatients()
  const [q, setQ] = useState('')
  useEffect(()=>{
    // seed some demo data
    set(Array.from({length:8}).map((_,i)=>({ id:i+1, name:`Patient ${i+1}`, gender: i%2?'Female':'Male', age: 20+i, createdAt: Date.now()-i*86400000 })))
  }, [set])

  const filtered = items.filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
  return (
    <section className="card">
      <div style={{display:'flex', gap:8, marginBottom:12}}>
        <input className="input" placeholder="Search patients..." value={q} onChange={e=>setQ(e.target.value)} />
        <a className="btn" href="/patients/new">Add Patient</a>
      </div>
      <DataTable columns={columns} data={filtered} />
    </section>
  )
}
