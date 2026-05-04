const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/database')

const User = require('./User')
const Category = require('./Category')
const Project = require('./Project')

const ProjectImage = sequelize.define('ProjectImage', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  project_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'projects', key: 'id' }
  },
  url: {
    type: DataTypes.STRING(500),
    allowNull: false
  },
  alt_text: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  sort_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'project_images'
})

const Skill = sequelize.define('Skill', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: true,
    comment: 'e.g. Design, Development, Tools'
  },
  icon_url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  proficiency: {
    type: DataTypes.INTEGER,
    defaultValue: 80,
    validate: { min: 0, max: 100 },
    comment: 'Skill proficiency 0–100'
  },
  status_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    comment: '1 for active, 0 for inactive'
  },
  sort_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'skills'
})

const Profile = sequelize.define('Profile', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: true,
    comment: 'e.g. Creative Designer & Developer'
  },
  bio: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  avatar_url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  hero_headline: {
    type: DataTypes.STRING(300),
    allowNull: true,
    comment: 'Large text in hero section'
  },
  hero_subtext: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  // Social links stored as JSON
  social_links: {
    type: DataTypes.JSONB,
    defaultValue: {},
    comment: '{ instagram, behance, dribbble, linkedin, github }'
  },
  // Resume/CV
  resume_url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  seo_title: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  seo_description: {
    type: DataTypes.STRING(500),
    allowNull: true
  }
}, {
  tableName: 'profiles'
})

const Media = sequelize.define('Media', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  filename: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  original_name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  mimetype: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  size: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  url: {
    type: DataTypes.STRING(500),
    allowNull: false
  },
  alt_text: {
    type: DataTypes.STRING(300),
    allowNull: true
  }
}, {
  tableName: 'media'
})

// ── Associations ──────────────────────────────────────────────────────────
Project.belongsTo(Category, { foreignKey: 'category_id', as: 'category', onDelete: 'SET NULL' })
Category.hasMany(Project, { foreignKey: 'category_id', as: 'projects', onDelete: 'SET NULL' })

Project.hasMany(ProjectImage, { foreignKey: 'project_id', as: 'images', onDelete: 'CASCADE' })
ProjectImage.belongsTo(Project, { foreignKey: 'project_id', as: 'project' })

module.exports = { sequelize, User, Category, Project, ProjectImage, Skill, Profile, Media }
