const jwt = require('jsonwebtoken');
const db = require('../models/database');
const secret = 'secret-chave-jwt';

exports.login = (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email é obrigatório' });
  }

  let user = db.users.find((u) => u.email === email);
  if (!user) {
    user = { id: String(db.users.length + 1), email };
    db.users.push(user);
  }

  const token = jwt.sign({ id: user.id, email: user.email }, secret, { expiresIn: '1h' });
  res.json({ token });
};
