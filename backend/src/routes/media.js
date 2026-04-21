const express = require('express')
const router = express.Router()
const multer = require('multer')
const path = require('path')
const { v4: uuidv4 } = require('uuid')
const { Media } = require('../models/index')
const auth = require('../middleware/auth')

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    cb(null, `${uuidv4()}${ext}`)
  }
})

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf') {
      cb(null, true)
    } else {
      cb(new Error('Only images and PDFs allowed'))
    }
  }
})

// GET /api/media — List all media (Admin)
router.get('/', auth, async (req, res) => {
  try {
    const media = await Media.findAll({ order: [['created_at', 'DESC']] })
    res.json(media)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// POST /api/media/upload — Upload file (Admin)
router.post('/upload', auth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file provided' })

    const baseUrl = `${req.protocol}://${req.get('host')}`
    const url = `${baseUrl}/uploads/${req.file.filename}`

    const media = await Media.create({
      filename: req.file.filename,
      original_name: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      url,
      alt_text: req.body.alt_text || ''
    })

    res.status(201).json(media)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// DELETE /api/media/:id — Delete media (Admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const media = await Media.findByPk(req.params.id)
    if (!media) return res.status(404).json({ error: 'Not found' })
    const fs = require('fs')
    const filePath = path.join(__dirname, '../../uploads', media.filename)
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
    await media.destroy()
    res.json({ message: 'Deleted' })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

module.exports = router
