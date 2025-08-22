import Doctor from '../models/Doctor.js'
export const list = async (req,res,next)=>{ try{ const d=await Doctor.find().sort({createdAt:-1}); res.json(d) }catch(e){ next(e) } }
export const create = async (req,res,next)=>{ try{ const d=await Doctor.create(req.body); res.json(d) }catch(e){ next(e) } }
