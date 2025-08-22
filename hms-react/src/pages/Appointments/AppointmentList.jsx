import React, { useEffect } from 'react'
import DataTable from '../../components/ui/DataTable'
import useAppointments from '../../store/entities/appointmentStore'
import { formatDate } from '../../utils/format'

const columns = [
  { key:'id', title:'ID' },
  { key:'patient', title:'Patient' },
  { key:'doctor', title:'Doctor' },
  { key:'time', title:'Time', render:(v)=> formatDate(v) },
  { key:'status', title:'Status' },
]

export default function AppointmentList(){
  const { items, set } = useAppointments()
  useEffect(()=>{
    set(Array.from({length:6}).map((_,i)=>({ id:i+1, patient:`Patient ${i+1}`, doctor:`Dr. ${String.fromCharCode(65+i)}`, time: Date.now()+i*3600000, status: i%2?'Confirmed':'Pending' })))
  }, [set])
  return (
    <section className="card">
      <div style={{display:'flex', justifyContent:'space-between', marginBottom:12}}>
        <h3 style={{margin:0}}>Appointments</h3>
        <a className="btn" href="/appointments/new">New Appointment</a>
      </div>
      <DataTable columns={columns} data={items} />
    </section>
  )
}
