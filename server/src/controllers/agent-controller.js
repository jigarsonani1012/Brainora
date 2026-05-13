const { catalog } = require("../services/agent-catalog");

function listAgents(_req, res) {
  res.json({ agents: catalog });
}

module.exports = { listAgents };
