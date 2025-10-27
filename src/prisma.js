import { PrismaClient } from '@prisma/client'
import dotenv from 'dotenv'

dotenv.config()

export const prisma = new PrismaClient({
    datasources: {
        db: {
            // Используем прямое подключение
            url: process.env.DIRECT_DATABASE_URL || process.env.DATABASE_URL,
        },
    },
})