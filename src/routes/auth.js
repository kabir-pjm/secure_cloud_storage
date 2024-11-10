const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const secretKey = 'your_secret_key';

router.post('/login', (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).send("Username is required");

  const user = { id: 1, username, role: 'user' }; // Placeholder user data
  const token = jwt.sign(user, secretKey, { expiresIn: '1h' });

  res.json({ token });
});

module.exports = router;
