const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/database')

const Project = sequelize.define('Project', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(220),
    allowNull: false,
    unique: true
  },
  tagline: {
    type: DataTypes.STRING(300),
    allowNull: true,
    comment: 'Short one-liner shown on project card'
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  cover_image: {
    type: DataTypes.STRING(500),
    allowNull: true,
    comment: 'URL or path to cover image'
  },
  category_id: {
    type: DataTypes.UUID,
    allowNull: true,
    references: { model: 'categories', key: 'id' }
  },
  // Metadata fields (inspired by arissar.com)
  project_type: {
    type: DataTypes.STRING(100),
    allowNull: true,
    comment: 'e.g. Personal, Freelance, School'
  },
  client: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  company: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  role: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  strategies: {
    type: DataTypes.STRING(300),
    allowNull: true,
    comment: 'e.g. UI/UX Design, Illustration'
  },
  tools_used: {
    type: DataTypes.STRING(300),
    allowNull: true,
    comment: 'e.g. Figma, Procreate, After Effects'
  },
  timeline_start: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  timeline_end: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  external_url: {
    type: DataTypes.STRING(500),
    allowNull: true,
    comment: 'Link to live project or case study'
  },
  is_featured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  is_published: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  sort_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'projects'
})

module.exports = Project
