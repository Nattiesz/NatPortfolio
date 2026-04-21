require('dotenv').config()
const app = require('./src/app')
const { sequelize } = require('./src/config/database')

const PORT = process.env.PORT || 4000

async function startServer() {
  try {
    await sequelize.authenticate()
    console.log('✅ Database connection established.')

    // Sync models (use migrations in production)
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: true })
      console.log('✅ Database synced (development mode).')
    }

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`)
      console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`)
    })
  } catch (error) {
    console.error('❌ Unable to start server:', error)
    process.exit(1)
  }
}

startServer()
