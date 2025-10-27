import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()

export function requireAuth(req, res, next) {
    const auth = req.headers.authorization || ''
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : null
    if (!token) return res.status(401).json({ error: 'Token missing' })

    try {
        const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET)
        req.user = { id: payload.sub, email: payload.email }
        next()
    } catch (e) {
        return res.status(401).json({ error: 'Invalid or expired token' })
    }
}