async function getAdminOverview(_req, res) {
  res.json({
    stats: {
      users: 128,
      activeAgents: 12,
      monthlyRequests: 12400,
      revenue: 9400,
    },
  });
}

module.exports = { getAdminOverview };
