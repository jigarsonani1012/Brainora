const router = require("express").Router();
const { listAgents } = require("../controllers/agent-controller");

router.get("/", listAgents);

module.exports = router;
