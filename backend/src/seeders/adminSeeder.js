const bcrypt = require('bcryptjs')
require('dotenv').config()
const { sequelize } = require('../config/database')
const User = require('../models/User')
const { Profile } = require('../models/index')
const Category = require('../models/Category')

async function seed() {
  try {
    await sequelize.authenticate()
    await sequelize.sync({ alter: true })
    console.log('✅ DB connected and synced')

    // Seed admin user
    const existingUser = await User.scope('withPassword').findOne({ where: { username: 'admin' } })
    if (!existingUser) {
      const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin1234', 12)
      await User.create({
        username: 'admin',
        email: process.env.ADMIN_EMAIL || 'admin@portfolio.local',
        password_hash: hash,
        role: 'admin'
      })
      console.log('✅ Admin user created (username: admin)')
    } else {
      console.log('ℹ️  Admin user already exists, skipping.')
    }

    // Seed default profile
    const profileCount = await Profile.count()
    if (profileCount === 0) {
      await Profile.create({
        name: 'Your Name',
        title: 'Creative Designer & Developer',
        bio: 'Hello! I am a designer who loves crafting beautiful digital experiences.',
        hero_headline: 'Designing\nExperiences',
        hero_subtext: 'Creative Designer based in Bangkok, Thailand.',
        email: 'hello@yourportfolio.com',
        social_links: {
          instagram: '',
          behance: '',
          dribbble: '',
          linkedin: '',
          github: ''
        }
      })
      console.log('✅ Default profile created')
    }

    // Seed default categories
    const catCount = await Category.count()
    if (catCount === 0) {
      await Category.bulkCreate([
        { name: 'UI/UX Design', slug: 'ui-ux', color: '#6366f1', sort_order: 1 },
        { name: 'Illustration', slug: 'illustration', color: '#ec4899', sort_order: 2 },
        { name: 'Graphic Design', slug: 'graphic', color: '#f59e0b', sort_order: 3 },
        { name: 'Animation', slug: 'animation', color: '#10b981', sort_order: 4 },
        { name: 'Development', slug: 'dev', color: '#3b82f6', sort_order: 5 }
      ])
      console.log('✅ Default categories created')
    }

    console.log('\n🎉 Seeding complete!')
    process.exit(0)
  } catch (err) {
    console.error('❌ Seeding failed:', err)
    process.exit(1)
  }
}

seed()
