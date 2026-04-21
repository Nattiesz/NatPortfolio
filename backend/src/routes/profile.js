const express = require('express')
const router = express.Router()
const { Profile } = require('../models/index')
const auth = require('../middleware/auth')

// GET /api/profile — Public (returns first/only profile)
router.get('/', async (req, res) => {
  try {
    const profile = await Profile.findOne()
    if (!profile) return res.status(404).json({ error: 'Profile not configured' })
    res.json(profile)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// PUT /api/profile — Admin update
router.put('/', auth, async (req, res) => {
  try {
    let profile = await Profile.findOne()
    if (!profile) {
      profile = await Profile.create(req.body)
    } else {
      await profile.update(req.body)
    }
    res.json(profile)
  } catch (err) { res.status(400).json({ error: err.message }) }
})

module.exports = router
