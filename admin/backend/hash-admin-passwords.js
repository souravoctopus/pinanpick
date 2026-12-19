// Converts plain-text passwords in the admin table to the "salt:hash" format
// that verifyPassword in server.js expects. Already hashed rows are skipped.
//   node hash-admin-passwords.js --dry-run   (check only, saves nothing)
//   node hash-admin-passwords.js
const crypto = require('crypto');
const pool = require('./config/db');

const HASHED = /^[0-9a-f]{32}:[0-9a-f]{128}$/;
const dryRun = process.argv.includes('--dry-run');

async function main() {
  const { rows } = await pool.query('SELECT id, password FROM admin');

  for (const { id, password } of rows) {
    if (!password || HASHED.test(password)) {
      console.log(`admin ${id}: skipped`);
      continue;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    if (!dryRun) {
      await pool.query('UPDATE admin SET password = $1 WHERE id = $2', [`${salt}:${hash}`, id]);
    }
    console.log(`admin ${id}: ${dryRun ? 'would be hashed' : 'hashed'}`);
  }
}

main()
  .catch((error) => {
    console.error('Error:', error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
