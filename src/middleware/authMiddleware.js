const jwt = require('jsonwebtoken');
const secret = 'secret-chave-jwt';

module.exports = (req, res, next) => {
  if (req.path.startsWith('/auth') || req.path.startsWith('/docs')) {
    return next();
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token ausente ou inválido' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const payload = jwt.verify(token, secret);
    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};
