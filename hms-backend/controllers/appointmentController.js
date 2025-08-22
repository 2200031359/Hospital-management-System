import Appointment from '../models/Appointment.js'
export const list = async (req,res,next)=>{
  try{
    const a = await Appointment.find().populate('patient').populate('doctor').sort({ time:-1 })
    res.json(a)
  }catch(e){ next(e) }
}
export const create = async (req,res,next)=>{
  try{
    const a = await Appointment.create(req.body)
    res.json(a)
  }catch(e){ next(e) }
}
