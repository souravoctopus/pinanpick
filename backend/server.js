
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const pool = require('./config/db');
require('dotenv').config();

const app = express();

// Vite uses 5174 when 5173 is already taken (e.g. by the admin frontend)
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174']
}));

app.use(express.json());

// Names: letters only (any language), single spaces between words, 2–50 characters
const NAME_PATTERN = /^(?=.{2,50}$)[\p{L}\p{M}]+(?: [\p{L}\p{M}]+)*$/u;

// Login tokens: "userid.expiry.signature", signed with AUTH_SECRET from .env,
// so the browser cannot change the user id.
const TOKEN_DAYS = 30;
const AUTH_SECRET = process.env.AUTH_SECRET || crypto.randomBytes(32).toString('hex');
if (!process.env.AUTH_SECRET) {
  console.warn('AUTH_SECRET is not set in .env: everyone is logged out when the server restarts');
}

const sign = (text) => crypto.createHmac('sha256', AUTH_SECRET).update(text).digest('hex');

function createToken(userId) {
  const payload = `${userId}.${Date.now() + TOKEN_DAYS * 24 * 60 * 60 * 1000}`;
  return `${payload}.${sign(payload)}`;
}

// The logged-in user's id from the "Authorization: Bearer ..." header, or null
function getUserId(req) {
  const match = /^Bearer (\d+)\.(\d+)\.([0-9a-f]{64})$/.exec(req.get('authorization') || '');
  if (!match) return null;
  const [, id, expires, signature] = match;
  const expected = sign(`${id}.${expires}`);
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  return Number(expires) > Date.now() ? Number(id) : null;
}

// Home API
app.get('/', (req, res) => {
  res.json({
    message: 'Pinenpick Backend is running!'
  });
});

app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM users'
    );

    res.json({
      success: true,
      data: result.rows
    });

  } catch (error) {
    console.error('Database error:', error.message);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Contact form: save a message
app.post('/api/contact', async (req, res) => {
  const { name, mobile, email, subject, message } = req.body || {};
  const fields = { name, mobile, email, subject, message };

  // All fields are required
  for (const [key, value] of Object.entries(fields)) {
    if (typeof value !== 'string' || !value.trim()) {
      return res.status(400).json({ success: false, message: `${key} is required` });
    }
  }
  if (!/^[0-9+ ]{10,15}$/.test(mobile.trim())) {
    return res.status(400).json({ success: false, message: 'Invalid mobile number' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ success: false, message: 'Invalid email address' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO contact_messages (name, mobile, email, subject, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, created_at`,
      [name.trim(), mobile.trim(), email.trim(), subject.trim(), message.trim()]
    );

    res.status(201).json({
      success: true,
      message: 'Message received',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Database error:', error.message);
    res.status(500).json({ success: false, message: 'Could not save your message' });
  }
});

// Homestay booking: save the guest details in rishap_homestay
app.post('/api/booking', async (req, res) => {
  const { name, phone, date, nights, guests, total } = req.body || {};
  const nightCount = Number(nights);
  const guestCount = Number(guests);
  const amount = Number(total);

  if (typeof name !== 'string' || !NAME_PATTERN.test(name.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Name can contain only letters and spaces (2–50 characters)'
    });
  }
  if (typeof phone !== 'string' || !/^[0-9]{10}$/.test(phone.trim())) {
    return res.status(400).json({ success: false, message: 'Phone number must be exactly 10 digits' });
  }
  // Must be a real calendar date (YYYY-MM-DD), today or later
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00Z`) : null;
  if (!parsed || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    return res.status(400).json({ success: false, message: 'Invalid check-in date' });
  }
  if (date < new Date().toISOString().slice(0, 10)) {
    return res.status(400).json({ success: false, message: 'Check-in date cannot be in the past' });
  }
  if (!Number.isInteger(nightCount) || nightCount < 1 || nightCount > 30) {
    return res.status(400).json({ success: false, message: 'Nights must be between 1 and 30' });
  }
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 20) {
    return res.status(400).json({ success: false, message: 'Guests must be between 1 and 20' });
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ success: false, message: 'Invalid total amount' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO rishap_homestay (username, phone, check_in_date, night, guest, total_amount)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [name.trim(), phone.trim(), date, nightCount, guestCount, amount]
    );

    res.status(201).json({ success: true, message: 'Booking received', data: result.rows[0] });
  } catch (error) {
    console.error('Database error:', error.message);
    res.status(500).json({ success: false, message: 'Could not save your booking' });
  }
});

// Logged-in user's own name and mobile, shown on the checkout page
app.get('/api/me', async (req, res) => {
  const userId = getUserId(req);
  if (!userId) {
    return res.status(401).json({ success: false, message: 'Please log in first' });
  }

  try {
    const result = await pool.query('SELECT name, mobile FROM users WHERE id = $1', [userId]);
    if (!result.rows[0]) {
      return res.status(401).json({ success: false, message: 'User not found, please log in again' });
    }
    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Database error:', error.message);
    res.status(500).json({ success: false, message: 'Could not load your details' });
  }
});

// Package checkout: save the order in tour_package, one row per package.
// The order date is filled in by the created_at column.
app.post('/api/order', async (req, res) => {
  const body = req.body || {};
  const text = (value) => (typeof value === 'string' ? value.trim() : '');
  const bad = (message) => res.status(400).json({ success: false, message });

  const address = text(body.address);
  const pincode = text(body.pincode);
  const city = text(body.city);
  const state = text(body.state);
  const { items } = body;
  // Only logged-in users can order; the order shows under their My Orders
  const userId = getUserId(req);
  if (!userId) {
    return res.status(401).json({ success: false, message: 'Please log in to place your order' });
  }

  if (!address) return bad('Please enter your address');
  if (!/^[1-9][0-9]{5}$/.test(pincode)) return bad('Enter a valid 6-digit pincode');
  if (!city || city.length > 100) return bad('Enter a valid city');
  if (!state || state.length > 100) return bad('Enter a valid state');
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
    return bad('Your order has no packages');
  }

  // Name and mobile come from the users table, not from the browser
  let user;
  try {
    const result = await pool.query('SELECT name, mobile FROM users WHERE id = $1', [userId]);
    user = result.rows[0];
  } catch (error) {
    console.error('Database error:', error.message);
    return res.status(500).json({ success: false, message: 'Could not save your order' });
  }
  if (!user) {
    return res.status(401).json({ success: false, message: 'User not found, please log in again' });
  }
  const mobile = cleanMobile(user.mobile);
  if (!mobile) return bad('Your account has no valid mobile number');

  const values = [];
  const rows = [];
  for (const item of items) {
    const itemName = text(item?.item_name);
    const price = Number(item?.price);
    const quantity = Number(item?.quantity);
    const tax = Number(item?.tax);
    const total = Number(item?.total_amount);
    const img = text(item?.img) || null; // image path, like users_cart.img

    if (!itemName || itemName.length > 200) return bad('Invalid package name');
    if (!Number.isFinite(price) || price <= 0) return bad('Invalid price');
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      return bad('Quantity must be between 1 and 10');
    }
    if (!Number.isFinite(tax) || tax < 0) return bad('Invalid tax');
    if (!Number.isFinite(total) || total <= 0) return bad('Invalid total amount');
    if (img && img.length > 500) return bad('Invalid package image');

    // Same order as the columns in the INSERT below
    const row = [userId, user.name, mobile, address, pincode, city, state, itemName, price, quantity, tax, total, img];
    rows.push(`(${row.map((_, i) => `$${values.length + i + 1}`).join(', ')})`);
    values.push(...row);
  }

  try {
    // One INSERT for all rows, so an order is saved completely or not at all
    const result = await pool.query(
      `INSERT INTO tour_package
         (userid, username, mobile, address, pincode, city, state, item_name, price, quantity, tax, total_amount, img)
       VALUES ${rows.join(', ')}
       RETURNING id, created_at`,
      values
    );
    res.status(201).json({ success: true, message: 'Order received', data: result.rows });
  } catch (error) {
    console.error('Database error:', error.message);
    res.status(500).json({ success: false, message: 'Could not save your order' });
  }
});

// My Orders: packages ordered by this user, newest first.
// The user comes from the login token, so nobody can see another user's orders.
app.get('/api/orders', async (req, res) => {
  const userId = getUserId(req);

  if (!userId) {
    return res.status(401).json({ success: false, message: 'Please log in first' });
  }

  try {
    const result = await pool.query(
      `SELECT id, item_name, quantity, total_amount, img, created_at
       FROM tour_package WHERE userid = $1 ORDER BY id DESC`,
      [userId]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Database error:', error.message);
    res.status(500).json({ success: false, message: 'Could not load your orders' });
  }
});

// Hash a password as "salt:hash" with scrypt (built into Node, no extra package)
function hashPassword(password) {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(16).toString('hex');
    crypto.scrypt(password, salt, 64, (err, key) => {
      if (err) reject(err);
      else resolve(`${salt}:${key.toString('hex')}`);
    });
  });
}

// Check a password against a stored "salt:hash"
function verifyPassword(password, stored) {
  return new Promise((resolve, reject) => {
    const [salt, hash] = String(stored).split(':');
    if (!salt || !hash) return resolve(false); // not a hashed password
    const expected = Buffer.from(hash, 'hex');
    crypto.scrypt(password, salt, expected.length, (err, key) => {
      if (err) reject(err);
      else resolve(key.length === expected.length && crypto.timingSafeEqual(key, expected));
    });
  });
}

// "+91 98765 43210", "919876543210" or "9876543210" -> "9876543210"; null if invalid.
// Keep in sync with cleanMobile in frontend/src/components/LoginModal.jsx.
function cleanMobile(value) {
  if (typeof value !== 'string') return null;
  const digits = value.replace(/[^0-9]/g, '').replace(/^(?:91|0)(?=[0-9]{10}$)/, '');
  return /^[6-9][0-9]{9}$/.test(digits) ? digits : null;
}

// Login: check mobile number and password
app.post('/api/login', async (req, res) => {
  const { password } = req.body || {};
  const mobile = cleanMobile(req.body?.mobile);

  if (!mobile) {
    return res.status(400).json({ success: false, message: 'Enter a valid 10-digit mobile number' });
  }
  if (typeof password !== 'string' || !password) {
    return res.status(400).json({ success: false, message: 'Password is required' });
  }

  try {
    const result = await pool.query(
      'SELECT id, name, mobile, password FROM users WHERE mobile = $1',
      [mobile]
    );
    const user = result.rows[0];

    if (!user || !(await verifyPassword(password, user.password))) {
      return res.status(401).json({ success: false, message: 'Incorrect mobile number or password' });
    }

    res.json({
      success: true,
      message: 'Logged in',
      data: { id: user.id, full_name: user.name, mobile: user.mobile, token: createToken(user.id) }
    });
  } catch (error) {
    console.error('Database error:', error.message);
    res.status(500).json({ success: false, message: 'Could not log you in' });
  }
});

// Register: create a new user account
app.post('/api/register', async (req, res) => {
  const { name, password } = req.body || {};
  const mobile = cleanMobile(req.body?.mobile);

  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ success: false, message: 'Name is required' });
  }
  if (!NAME_PATTERN.test(name.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Name can contain only letters and spaces (2–50 characters)'
    });
  }
  if (!mobile) {
    return res.status(400).json({ success: false, message: 'Enter a valid 10-digit mobile number' });
  }
  if (typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
  }

  try {
    const hashed = await hashPassword(password);
    const result = await pool.query(
      `INSERT INTO users (name, mobile, password)
       VALUES ($1, $2, $3)
       RETURNING id, name AS full_name, mobile, created_at`,
      [name.trim(), mobile, hashed]
    );

    res.status(201).json({
      success: true,
      message: 'Account created',
      data: { ...result.rows[0], token: createToken(result.rows[0].id) }
    });
  } catch (error) {
    if (error.code === '23505') {
      // unique violation on mobile
      return res.status(409).json({ success: false, message: 'An account with this mobile number already exists' });
    }
    console.error('Database error:', error.message);
    res.status(500).json({ success: false, message: 'Could not create your account' });
  }
});

// Add to cart: save a product in users_cart for a logged-in user.
// If the user already has this product, its quantity is updated instead.
app.post('/api/cart', async (req, res) => {
  const { userid, productname, productqty, price, img } = req.body || {};
  const userId = Number(userid);
  const qty = Number(productqty);
  const amount = Number(price);

  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(401).json({ success: false, message: 'Please log in first' });
  }
  if (typeof productname !== 'string' || !productname.trim()) {
    return res.status(400).json({ success: false, message: 'Product name is required' });
  }
  if (!Number.isInteger(qty) || qty < 1) {
    return res.status(400).json({ success: false, message: 'Invalid quantity' });
  }
  if (!Number.isFinite(amount) || amount < 0) {
    return res.status(400).json({ success: false, message: 'Invalid price' });
  }

  try {
    // Take the name from the users table, not from the browser
    const userResult = await pool.query('SELECT name FROM users WHERE id = $1', [userId]);
    const user = userResult.rows[0];
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found, please log in again' });
    }

    const name = productname.trim();
    const image = typeof img === 'string' ? img : null;

    const updated = await pool.query(
      `UPDATE users_cart SET productqty = $1, price = $2, img = $3
       WHERE userid = $4 AND productname = $5
       RETURNING id, userid, username, productname, productqty, price, img`,
      [qty, amount, image, userId, name]
    );
    if (updated.rows[0]) {
      return res.json({ success: true, message: 'Cart updated', data: updated.rows[0] });
    }

    const inserted = await pool.query(
      `INSERT INTO users_cart (userid, username, productname, productqty, price, img)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, userid, username, productname, productqty, price, img`,
      [userId, user.name, name, qty, amount, image]
    );
    res.status(201).json({ success: true, message: 'Added to cart', data: inserted.rows[0] });
  } catch (error) {
    console.error('Database error:', error.message);
    res.status(500).json({ success: false, message: 'Could not save your cart' });
  }
});

// Get cart: all products in users_cart for this user (used after login)
app.get('/api/cart', async (req, res) => {
  const userId = Number(req.query.userid);

  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(401).json({ success: false, message: 'Please log in first' });
  }

  try {
    const result = await pool.query(
      `SELECT id, productname, productqty, price, img
       FROM users_cart WHERE userid = $1 ORDER BY id`,
      [userId]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Database error:', error.message);
    res.status(500).json({ success: false, message: 'Could not load your cart' });
  }
});

// Remove from cart: delete a product from users_cart for this user
app.delete('/api/cart', async (req, res) => {
  const { userid, productname } = req.body || {};
  const userId = Number(userid);

  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(401).json({ success: false, message: 'Please log in first' });
  }
  if (typeof productname !== 'string' || !productname.trim()) {
    return res.status(400).json({ success: false, message: 'Product name is required' });
  }

  try {
    const result = await pool.query(
      'DELETE FROM users_cart WHERE userid = $1 AND productname = $2',
      [userId, productname.trim()]
    );
    res.json({ success: true, message: 'Removed from cart', deleted: result.rowCount });
  } catch (error) {
    console.error('Database error:', error.message);
    res.status(500).json({ success: false, message: 'Could not remove the item' });
  }
});

// Create the contact and order tables if they do not exist yet
async function ensureTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      mobile VARCHAR(20) NOT NULL,
      email VARCHAR(255) NOT NULL,
      subject VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tour_package (
      id SERIAL PRIMARY KEY,
      username VARCHAR(100) NOT NULL,
      mobile VARCHAR(15) NOT NULL,
      address TEXT,
      pincode VARCHAR(10),
      city VARCHAR(100),
      state VARCHAR(100),
      item_name VARCHAR(200) NOT NULL,
      price NUMERIC(10, 2) NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      tax NUMERIC(10, 2) DEFAULT 0,
      total_amount NUMERIC(12, 2) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  // tax was NUMERIC(5, 2), which cannot hold amounts of 1000 or more
  await pool.query('ALTER TABLE tour_package ALTER COLUMN tax TYPE NUMERIC(10, 2)');
  // who placed the order; empty for orders made before login was required
  await pool.query('ALTER TABLE tour_package ADD COLUMN IF NOT EXISTS userid INTEGER');
  // path of the package's image, e.g. /images/...
  await pool.query('ALTER TABLE tour_package ADD COLUMN IF NOT EXISTS img TEXT');
  // users log in with their mobile number, so it must be unique
  await pool.query('CREATE UNIQUE INDEX IF NOT EXISTS users_mobile_key ON users (mobile)');
}

const PORT = process.env.PORT || 5000;

ensureTables()
  .catch((error) => console.error('Table setup error:', error.message))
  .finally(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  });
