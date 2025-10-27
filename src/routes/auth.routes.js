import { Router } from 'express'
import { register, login, refresh } from '../controllers/auth.controller.js'
import { validate, schemas } from '../middleware/validate.js'
import { authLimiter } from '../middleware/rateLimit.js'

const r = Router()
r.post('/register', authLimiter, validate(schemas.register), register)
r.post('/login', authLimiter, validate(schemas.login), login)
r.post('/refresh', authLimiter, validate(schemas.refresh), refresh)
export default r