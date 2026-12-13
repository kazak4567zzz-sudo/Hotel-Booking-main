const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const mysql = require('../backend/node_modules/mysql2/promise');
const dotenv = require('../backend/node_modules/dotenv');

const root = path.resolve(__dirname, '..');
const configPath = path.join(root, '.local/db-admin.json');

async function main() {
  fs.mkdirSync(path.dirname(configPath), { recursive: true });
  const config = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, 'utf8').replace(/^\uFEFF/, ''))
    : { rootPassword: crypto.randomBytes(32).toString('hex'), appPassword: crypto.randomBytes(24).toString('hex') };
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2));

  const envPath = path.join(root, 'backend/.env');
  const existing = fs.readFileSync(fs.existsSync(envPath) ? envPath : path.join(root, 'backend/.env.example'), 'utf8');
  const env = dotenv.parse(existing);
  Object.assign(env, {
    DB_HOST: '127.0.0.1', DB_PORT: '3307', DB_USER: 'hotel_app',
    DB_PASSWORD: config.appPassword, DB_NAME: 'hotel_booking_system'
  });
  for (const key of ['JWT_SECRET_KEY', 'JWT_REFRESH_TOKEN_SECRET_KEY']) {
    if (!env[key] || env[key].startsWith('your_super_secret')) env[key] = crypto.randomBytes(48).toString('hex');
  }
  if (!env.EMAIL_USER || env.EMAIL_USER === 'your_smtp_user') {
    env.EMAIL_MODE = 'log';
    env.SEND_SENDER_MAIL = 'noreply@example.com';
  }
  fs.writeFileSync(envPath, Object.entries(env).map(([key, value]) => `${key}=${JSON.stringify(value)}`).join('\n') + '\n');

  if (process.argv.includes('--prepare')) {
    console.log('Local database credentials and backend environment prepared.');
    return;
  }

  const db = await mysql.createConnection({ host: '127.0.0.1', port: 3307, user: 'root', password: config.rootPassword });
  try {
    await db.query('CREATE DATABASE IF NOT EXISTS hotel_booking_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
    for (const host of ['localhost', '127.0.0.1']) {
      await db.query('CREATE USER IF NOT EXISTS ?@? IDENTIFIED BY ?', ['hotel_app', host, config.appPassword]);
      await db.query('GRANT ALL PRIVILEGES ON hotel_booking_system.* TO ?@?', ['hotel_app', host]);
    }
    console.log('Application database and dedicated database account are ready.');
  } finally {
    await db.end();
  }
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
