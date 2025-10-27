import rateLimit from 'express-rate-limit'

// 🔹 Ограничение для аутентификации — максимум 5 запросов в минуту
export const authLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 минута
    max: 5,
    message: { error: 'Too many login/register attempts. Try again later.' },
})

// 🔹 Универсальное ограничение (можно подключать где угодно)
export const generalLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 100,
    message: { error: 'Too many requests. Please slow down.' },
})