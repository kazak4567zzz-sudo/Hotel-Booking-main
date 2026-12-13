/* eslint-disable */
// Exercises the running local API and removes only the account it creates.
const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const base = 'http://127.0.0.1:5000';
const mailDirectory = path.resolve(__dirname, '../../.local/mail');
const email = `backend-smoke-${Date.now()}@example.com`;
const testMail = [];

async function request(route, { method = 'GET', body, token, status = 200 } = {}) {
  const response = await fetch(`${base}${route}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  const text = await response.text();
  let data;
  try { data = JSON.parse(text); } catch { data = text; }
  assert.equal(response.status, status, `${method} ${route}: ${text}`);
  if (typeof data === 'object' && 'result_code' in data && status < 400) assert.equal(data.result_code, 0);
  return data;
}

function mailToken() {
  const messages = fs.readdirSync(mailDirectory).filter((file) => file.endsWith('.json')).sort().reverse();
  for (const name of messages) {
    const file = path.join(mailDirectory, name);
    const message = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!JSON.stringify(message.to).includes(email)) continue;
    const link = message.html.match(/href="([^"]+)"/);
    if (!link) continue;
    if (!testMail.includes(file)) testMail.push(file);
    return new URL(link[1]).pathname.split('/').pop();
  }
  throw new Error('Local verification email was not recorded');
}

async function main() {
  assert.equal(process.env.EMAIL_MODE, 'log', 'Smoke test requires local email logging');
  assert.equal(process.env.DB_HOST, '127.0.0.1', 'Smoke test is local only');
  assert.notEqual(process.env.APP_NODE_ENV, 'production', 'Smoke test cannot run in production');
  const health = await request('/health');
  assert.equal(health.database, 'connected');

  const rooms = await request('/api/v1/all-rooms-list?limit=10&page=1');
  assert.ok(rooms.result.data.rows.length >= 4);
  assert.match(rooms.result.data.rows[0].room_name, /\p{Script=Cyrillic}/u);
  const room = rooms.result.data.rows.find((item) => item.room_status === 'available');
  assert.ok(room, 'An available demo room is required');
  const featured = await request('/api/v1/featured-rooms-list');
  assert.ok(featured.result.data.rows.length >= 1);
  const image = await fetch(room.room_images[0].url);
  assert.equal(image.status, 200, 'Room image must be accessible');
  console.log('PASS database health, rooms, featured rooms and images');

  const registration = await request('/api/v1/auth/registration', {
    method: 'POST', status: 201,
    body: { userName: email.split('@')[0], fullName: 'Сынақ пайдаланушысы', email, phone: `+7${Date.now()}`,
      password: 'LocalSmoke123!', dob: '1995-01-01', address: 'Қазақстан', gender: 'male', role: 'admin' }
  });
  assert.equal(registration.result.data.role, 'user', 'Public registration cannot grant admin access');
  const login = await request('/api/v1/auth/login', { method: 'POST', body: { email, password: 'LocalSmoke123!' } });
  const token = login.access_token;
  assert.ok(token);
  await request('/api/v1/dashboard', { token, status: 406 });
  await request('/api/v1/auth/send-email-verification-link', { method: 'POST', token });
  const verification = await request(`/api/v1/auth/verify-email/${mailToken()}`);
  assert.match(verification, /lang="kk"/);
  console.log('PASS registration, login, role protection and email verification');

  const date = new Date();
  date.setUTCDate(date.getUTCDate() + 2);
  const booking = await request(`/api/v1/placed-booking-order/${room.id}`, {
    method: 'POST', status: 201, token,
    body: { booking_dates: [date.toISOString().slice(0, 10)], upi_id: 'local-test@upi', transaction_id: `SMOKE-${Date.now()}` }
  });
  const bookingId = booking.result.data.id;
  assert.ok(bookingId);
  const history = await request('/api/v1/get-user-booking-orders?limit=10&page=1', { token });
  assert.ok(history.result.data.rows.some((item) => item.id === bookingId));
  await request(`/api/v1/cancel-booking-order/${bookingId}`, { method: 'PUT', token });
  console.log('PASS booking, booking history and cancellation');

  await request('/api/v1/auth/forgot-password', { method: 'POST', body: { email } });
  await request(`/api/v1/auth/reset-password/${mailToken()}`, {
    method: 'POST', body: { password: 'ChangedSmoke123!', confirmPassword: 'ChangedSmoke123!' }
  });
  const updatedLogin = await request('/api/v1/auth/login', { method: 'POST', body: { email, password: 'ChangedSmoke123!' } });
  assert.ok(updatedLogin.access_token);
  console.log('PASS password recovery and login with new password');

  const admin = await request('/api/v1/auth/login?loginType=admin', {
    method: 'POST', body: { email: 'admin@example.com', password: 'admin123' }
  });
  const dashboard = await request('/api/v1/dashboard', { token: admin.access_token });
  assert.ok(dashboard.result.data);
  console.log('PASS admin login and dashboard');
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
}).finally(async () => {
  if (process.env.DB_HOST !== '127.0.0.1' || process.env.APP_NODE_ENV === 'production') return;
  const db = await mysql.createConnection({ host: process.env.DB_HOST, port: Number(process.env.DB_PORT),
    user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME });
  try {
    // A unique test email prevents deleting any pre-existing account.
    await db.query('DELETE FROM users WHERE email = ?', [email]);
    testMail.forEach((file) => fs.unlinkSync(file));
    console.log('Test account and its bookings removed.');
  } finally { await db.end(); }
});
