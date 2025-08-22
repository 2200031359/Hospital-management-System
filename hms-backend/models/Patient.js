import mongoose from 'mongoose'

const PatientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  gender: { type: String, enum:['Male','Female','Other'], default:'Male' },
  age: Number,
  phone: String,
  address: String
}, { timestamps: true })

export default mongoose.model('Patient', PatientSchema)
