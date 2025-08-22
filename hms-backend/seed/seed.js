import dotenv from 'dotenv'
import mongoose from 'mongoose'
import User from '../models/User.js'
import Patient from '../models/Patient.js'
import Doctor from '../models/Doctor.js'
import Appointment from '../models/Appointment.js'

dotenv.config()

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/hms'

async function run(){
  await mongoose.connect(MONGO_URI)
  console.log('Connected to', MONGO_URI)

  await Promise.all([User.deleteMany({}), Patient.deleteMany({}), Doctor.deleteMany({}), Appointment.deleteMany({})])

  const admin = await User.create({ name:'Admin', email:'admin@hms.test', password:'admin123', role:'admin' })
  const reception = await User.create({ name:'Reception', email:'reception@hms.test', password:'recept123', role:'reception' })
  const drA = await Doctor.create({ name:'Dr. Smith', specialty:'Cardiology' })
  const drB = await Doctor.create({ name:'Dr. Alice', specialty:'Dermatology' })
  const p1 = await Patient.create({ name:'John Doe', gender:'Male', age:34, phone:'9999999999' })
  const p2 = await Patient.create({ name:'Jane Roe', gender:'Female', age:29, phone:'8888888888' })
  await Appointment.create({ patient:p1._id, doctor:drA._id, time:new Date(Date.now()+3600e3), status:'Confirmed' })
  await Appointment.create({ patient:p2._id, doctor:drB._id, time:new Date(Date.now()+7200e3), status:'Pending' })

  console.log('Seeded! Users:', admin.email, reception.email)
  process.exit(0)
}

run().catch(e=>{ console.error(e); process.exit(1) })
