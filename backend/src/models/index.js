const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/database')

const ProjectImage = sequelize.define('ProjectImage', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  project_id: {
    type: DataTypes.UUID,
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
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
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
  sort_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'skills'
})

const Profile = sequelize.define('Profile', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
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
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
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

module.exports = { ProjectImage, Skill, Profile, Media }
