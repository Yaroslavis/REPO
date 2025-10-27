import { z } from 'zod'

export const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse({ body: req.body, query: req.query, params: req.params })
    if (!result.success) {
        return res.status(400).json({ error: 'Validation failed', details: result.error.errors })
    }
    next()
}

export const schemas = {
    register: z.object({
        body: z.object({
            email: z.string().email(),
            password: z.string().min(8).regex(/[A-Z]/).regex(/[a-z]/).regex(/[0-9]/).regex(/[^A-Za-z0-9]/),
        }),
    }),
    login: z.object({
        body: z.object({
            email: z.string().email(),
            password: z.string().min(1),
        }),
    }),
    refresh: z.object({
        body: z.object({ refreshToken: z.string().min(10) }),
    }),
    resource: z.object({
        body: z.object({
            title: z.string().min(1),
            content: z.string().min(1),
        }),
    }),
}