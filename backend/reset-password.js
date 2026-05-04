const bcrypt = require('bcryptjs')
const { User } = require('./src/models/index')

async function reset() {
  try {
    const hash = await bcrypt.hash('admin1234', 12)
    const [updated] = await User.update(
      { password_hash: hash },
      { where: { username: 'admin' } }
    )
    if (updated) {
      console.log('✅ Admin password has been reset to: admin1234')
    } else {
      console.log('❌ Admin user not found.')
    }
    process.exit(0)
  } catch (err) {
    console.error('❌ Error:', err)
    process.exit(1)
  }
}

reset()
