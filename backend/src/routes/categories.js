const express = require('express')
const router = express.Router()
const { Category } = require('../models/index')
const auth = require('../middleware/auth')

router.get('/', async (req, res) => {
  try {
    const cats = await Category.findAll({ order: [['sort_order', 'ASC']] })
    res.json(cats)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

router.post('/', auth, async (req, res) => {
  try {
    const cat = await Category.create(req.body)
    res.status(201).json(cat)
  } catch (err) { res.status(400).json({ error: err.message }) }
})

router.put('/:id', auth, async (req, res) => {
  try {
    const cat = await Category.findByPk(req.params.id)
    if (!cat) return res.status(404).json({ error: 'Not found' })
    await cat.update(req.body)
    res.json(cat)
  } catch (err) { res.status(400).json({ error: err.message }) }
})

router.delete('/:id', auth, async (req, res) => {
  try {
    const cat = await Category.findByPk(req.params.id)
    if (!cat) return res.status(404).json({ error: 'Not found' })
    await cat.destroy()
    res.json({ message: 'Deleted' })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

module.exports = router
