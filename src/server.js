import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import helmet from 'helmet'
import path from 'path'
import { fileURLToPath } from 'url'

import authRoutes from './routes/auth.routes.js'
import resourceRoutes from './routes/resource.routes.js'

dotenv.config()

const app = express()

// ===== Middleware =====
app.use(express.json())
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
}))
app.use(helmet())

// ===== Пути для фронтенда (dist) =====
const __filename = fileURLToPath(
    import.meta.url)
const __dirname = path.dirname(__filename)
const clientDist = path.resolve(__dirname, '../client/dist')

// ===== Отдаём статические файлы React =====
app.use(express.static(clientDist))

// ===== API маршруты =====
app.use('/api/auth', authRoutes)
app.use('/api/resources', resourceRoutes)

// ===== Любой другой маршрут → index.html (для React Router) =====
// В Express 5 вместо '*' или '/*' используем универсальный RegExp
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'))
})

// ===== Запуск сервера =====
const port = process.env.PORT || 3000
app.listen(port, () => {
    console.log(`✅ Fullstack app running on http://localhost:${port}`)
})