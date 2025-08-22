import Patient from '../models/Patient.js'

export const list = async (req,res,next)=>{
  try{
    const q = req.query.q
    const filter = q ? { name: new RegExp(q, 'i') } : {}
    const data = await Patient.find(filter).sort({ createdAt:-1 })
    res.json(data)
  }catch(e){ next(e) }
}

export const create = async (req,res,next)=>{
  try{
    const p = await Patient.create(req.body)
    res.json(p)
  }catch(e){ next(e) }
}
