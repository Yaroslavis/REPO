import { prisma } from '../prisma.js'
import xss from 'xss'

export const createResource = async(req, res) => {
    const { title, content } = req.body
    const safeTitle = xss(title)
    const safeContent = xss(content)
    const item = await prisma.resource.create({
        data: { title: safeTitle, content: safeContent, ownerId: req.user.id },
    })
    res.status(201).json(item)
}

export const listResources = async(req, res) => {
    const page = parseInt(req.query.page || '1')
    const limit = parseInt(req.query.limit || '10')
    const skip = (page - 1) * limit
    const items = await prisma.resource.findMany({
        where: { ownerId: req.user.id },
        skip,
        take: limit,
    })
    res.json({ page, limit, items })
}