const router = require("express").Router();
const { streamReply } = require("../controllers/chat-controller");

router.post("/stream", streamReply);

module.exports = router;
