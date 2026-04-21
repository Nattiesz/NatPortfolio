module.exports = (err, req, res, next) => {
  console.error('❌ Error:', err.stack || err.message)

  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      error: 'Validation error',
      details: err.errors.map(e => ({ field: e.path, message: e.message }))
    })
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ error: 'Already exists', field: err.errors[0]?.path })
  }

  if (err.name === 'MulterError') {
    return res.status(400).json({ error: `File upload error: ${err.message}` })
  }

  res.status(err.status || 500).json({
    error: err.message || 'Internal server error'
  })
}
