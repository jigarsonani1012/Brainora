const router = require("express").Router();
const { getAdminOverview } = require("../controllers/admin-controller");
const { auth, requireAdmin } = require("../middleware/auth");

router.get("/overview", auth, requireAdmin, getAdminOverview);

module.exports = router;
