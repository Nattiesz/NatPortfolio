const express = require('express')
const router = express.Router()
const { Skill } = require('../models/index')
const auth = require('../middleware/auth')

router.get('/', async (req, res) => {
  try {
    const where = req.query.public === 'true' ? { status_active: true } : {}
    const skills = await Skill.findAll({ where, order: [['sort_order', 'ASC']] })
    res.json(skills)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

router.post('/', auth, async (req, res) => {
  try {
    const skill = await Skill.create(req.body)
    res.status(201).json(skill)
  } catch (err) { res.status(400).json({ error: err.message }) }
})

router.put('/:id', auth, async (req, res) => {
  try {
    const skill = await Skill.findByPk(req.params.id)
    if (!skill) return res.status(404).json({ error: 'Not found' })
    await skill.update(req.body)
    res.json(skill)
  } catch (err) { res.status(400).json({ error: err.message }) }
})

router.delete('/:id', auth, async (req, res) => {
  try {
    const skill = await Skill.findByPk(req.params.id)
    if (!skill) return res.status(404).json({ error: 'Not found' })
    await skill.destroy()
    res.json({ message: 'Deleted' })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

module.exports = router
