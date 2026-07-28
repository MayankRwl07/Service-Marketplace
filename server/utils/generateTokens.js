const jwt = require('jsonwebtoken');

// Short-lived access token carrying user id and role.
const generateAccessToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '15m' });

// Longer-lived refresh token used to mint new access tokens.
const generateRefreshToken = (id) =>
  jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d' });

module.exports = { generateAccessToken, generateRefreshToken };
