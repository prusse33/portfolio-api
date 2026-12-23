module.exports = (req, res, next) => {
  const body = req.body || {};
  const required = ['name', 'email', 'title', 'biography'];
  const invalid = required.filter((f) => typeof body[f] !== 'string' || !body[f].trim());

  if (invalid.length) {
    return res.status(400).json({ error: `Missing or invalid fields: ${invalid.join(', ')}` });
  }
  if (!/^\S+@\S+\.\S+$/.test(body.email)) {
    return res.status(400).json({ error: 'Invalid email' });
  }
  next();
};
