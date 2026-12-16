module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const key = process.env.SERPAPI_KEY;
  res.json({ ok: true, hasKey: !!key, keyPrefix: key ? key.slice(0, 8) : null });
};
