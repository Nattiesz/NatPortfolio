const express = require('express')
const router = express.Router()

const authRoutes = require('./auth')
const projectRoutes = require('./projects')
const categoryRoutes = require('./categories')
const skillRoutes = require('./skills')
const profileRoutes = require('./profile')
const mediaRoutes = require('./media')

// Public routes
router.use('/auth', authRoutes)
router.use('/projects', projectRoutes)
router.use('/categories', categoryRoutes)
router.use('/skills', skillRoutes)
router.use('/profile', profileRoutes)

// Protected routes (require auth)
router.use('/media', mediaRoutes)

module.exports = router
