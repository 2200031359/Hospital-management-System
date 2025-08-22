import { Router } from 'express'
import { auth } from '../middleware/auth.js'
import { list, create } from '../controllers/doctorController.js'
const router = Router()
router.get('/', auth(['admin','reception','doctor']), list)
router.post('/', auth(['admin']), create)
export default router
