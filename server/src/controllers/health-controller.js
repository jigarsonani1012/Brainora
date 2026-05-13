function getHealth(_req, res) {
  res.json({
    ok: true,
    service: "brainora-server",
    timestamp: new Date().toISOString(),
  });
}

module.exports = { getHealth };
