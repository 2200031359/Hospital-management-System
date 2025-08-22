import { Router } from 'express'
import { auth } from '../middleware/auth.js'
import { list, create } from '../controllers/appointmentController.js'
const router = Router()
router.get('/', auth(['admin','doctor','reception']), list)
router.post('/', auth(['admin','reception']), create)
export default router
