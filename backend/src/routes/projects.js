const express = require('express')
const router = express.Router()
const { Op } = require('sequelize')
const Project = require('../models/Project')
const Category = require('../models/Category')
const { ProjectImage } = require('../models/index')
const auth = require('../middleware/auth')

// ── GET /api/projects — Public list ──────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { category, featured, page = 1, limit = 20 } = req.query
    const where = { is_published: true }
    if (category) where['$Category.slug$'] = category
    if (featured === 'true') where.is_featured = true

    const projects = await Project.findAndCountAll({
      where,
      include: [
        { model: Category, attributes: ['id', 'name', 'slug', 'color'] },
        { model: ProjectImage, as: 'images', limit: 1, order: [['sort_order', 'ASC']] }
      ],
      order: [['sort_order', 'ASC'], ['created_at', 'DESC']],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit)
    })

    res.json({
      data: projects.rows,
      total: projects.count,
      page: parseInt(page),
      totalPages: Math.ceil(projects.count / parseInt(limit))
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/projects/:slug — Public detail ───────────────────────────────
router.get('/:slug', async (req, res) => {
  try {
    const project = await Project.findOne({
      where: { slug: req.params.slug, is_published: true },
      include: [
        { model: Category, attributes: ['id', 'name', 'slug', 'color'] },
        { model: ProjectImage, as: 'images', order: [['sort_order', 'ASC']] }
      ]
    })
    if (!project) return res.status(404).json({ error: 'Project not found' })
    res.json(project)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/projects — Admin create ─────────────────────────────────────
router.post('/', auth, async (req, res) => {
  try {
    const project = await Project.create(req.body)
    res.status(201).json(project)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// ── PUT /api/projects/:id — Admin update ──────────────────────────────────
router.put('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id)
    if (!project) return res.status(404).json({ error: 'Not found' })
    await project.update(req.body)
    res.json(project)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// ── DELETE /api/projects/:id — Admin delete ───────────────────────────────
router.delete('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id)
    if (!project) return res.status(404).json({ error: 'Not found' })
    await project.destroy()
    res.json({ message: 'Project deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/projects/admin/all — Admin: all projects incl. unpublished ───
router.get('/admin/all', auth, async (req, res) => {
  try {
    const projects = await Project.findAll({
      include: [{ model: Category, attributes: ['id', 'name', 'slug'] }],
      order: [['sort_order', 'ASC'], ['created_at', 'DESC']]
    })
    res.json(projects)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router
