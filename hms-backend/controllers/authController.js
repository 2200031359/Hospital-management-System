import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const sign = (user) => jwt.sign({ id:user._id, email:user.email, role:user.role, name:user.name }, process.env.JWT_SECRET, { expiresIn:'2d' })

export const register = async (req,res,next)=>{
  try{
    const user = await User.create(req.body)
    return res.json({ token: sign(user), user })
  }catch(e){ next(e) }
}

export const login = async (req,res,next)=>{
  try{
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if(!user) return res.status(401).json({ message:'Invalid credentials' })
    const ok = await user.compare(password)
    if(!ok) return res.status(401).json({ message:'Invalid credentials' })
    return res.json({ token: sign(user), user })
  }catch(e){ next(e) }
}
