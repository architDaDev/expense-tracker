import {signUp, login} from '../controllers/authController.js'
import express from 'express'

const router = express.Router()

router.post('/sign-up', signUp)
router.post('/login', login)

export default router;

