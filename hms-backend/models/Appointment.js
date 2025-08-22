import mongoose from 'mongoose'
const AppointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  time: { type: Date, required: true },
  status: { type: String, enum:['Pending','Confirmed','Cancelled'], default:'Pending' }
}, { timestamps: true })
export default mongoose.model('Appointment', AppointmentSchema)
