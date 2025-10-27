import { Router } from 'express'
import { requireAuth } from '../middleware/auth.js'
import { createResource, listResources } from '../controllers/resource.controller.js'
import { validate, schemas } from '../middleware/validate.js'

const r = Router()
r.use(requireAuth)
r.post('/', validate(schemas.resource), createResource)
r.get('/', listResources)
export default r