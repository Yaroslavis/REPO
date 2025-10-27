import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import { prisma } from '../prisma.js'
import dotenv from 'dotenv'
dotenv.config()

const ACCESS_TTL = '15m'
const REFRESH_TTL = 7 * 24 * 60 * 60 * 1000

function signAccess(user) {
    return jwt.sign({ email: user.email }, process.env.JWT_ACCESS_SECRET, {
        subject: user.id.toString(),
        expiresIn: ACCESS_TTL,
    })
}

function randomToken() {
    return crypto.randomBytes(48).toString('hex')
}

export const register = async(req, res) => {
    const { email, password } = req.body
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) return res.status(400).json({ error: 'Email already in use' })

    const hash = await bcrypt.hash(password, 12)
    const user = await prisma.user.create({ data: { email, password: hash } })
    const access = signAccess(user)
    const refresh = randomToken()
    await prisma.refreshToken.create({
        data: {
            userId: user.id,
            tokenHash: await bcrypt.hash(refresh, 10),
            expiresAt: new Date(Date.now() + REFRESH_TTL),
        },
    })
    res.status(201).json({ accessToken: access, refreshToken: refresh })
}

export const login = async(req, res) => {
    const { email, password } = req.body
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) return res.status(401).json({ error: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' })

    const access = signAccess(user)
    const refresh = randomToken()
    await prisma.refreshToken.create({
        data: {
            userId: user.id,
            tokenHash: await bcrypt.hash(refresh, 10),
            expiresAt: new Date(Date.now() + REFRESH_TTL),
        },
    })
    res.json({ accessToken: access, refreshToken: refresh })
}

export const refresh = async(req, res) => {
    const { refreshToken } = req.body
    const tokens = await prisma.refreshToken.findMany({ where: { expiresAt: { gt: new Date() } } })
    let match = null
    for (const t of tokens) {
        if (await bcrypt.compare(refreshToken, t.tokenHash)) match = t
    }
    if (!match) return res.status(401).json({ error: 'Invalid refresh token' })

    const user = await prisma.user.findUnique({ where: { id: match.userId } })
    const access = signAccess(user)
    const newRefresh = randomToken()
    await prisma.refreshToken.update({ where: { id: match.id }, data: { tokenHash: await bcrypt.hash(newRefresh, 10) } })
    res.json({ accessToken: access, refreshToken: newRefresh })
}