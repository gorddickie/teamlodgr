module.exports = (req, res) => {
  res.json({ ok: true, env_has_serpapi: !!process.env.SERPAPI_KEY });
};
