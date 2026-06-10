const { verifyPassword } = require('./auth');

const users = {};  // In-memory store (demo only)

async function register(username, password) {
  if (users[username]) throw new Error('User already exists');
  users[username] = await require('./auth').hashPassword(password);
}

async function login(username, password) {
  const hash = users[username];
  if (!hash) throw new Error('User not found');
  const valid = await verifyPassword(password, hash);
  if (!valid) throw new Error('Invalid credentials');
  return { username, authenticated: true };
}

module.exports = { register, login };
