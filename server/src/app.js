const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const path = require("path");
const { env } = require("./config/env");

const app = express();

app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json({ limit: "4mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/uploads", express.static(path.resolve(process.cwd(), env.uploadDir)));

app.use("/api/health", require("./routes/health-routes"));
app.use("/api/auth", require("./routes/auth-routes"));
app.use("/api/agents", require("./routes/agent-routes"));
app.use("/api/chats", require("./routes/chat-routes"));
app.use("/api/admin", require("./routes/admin-routes"));

app.use((error, _req, res, _next) => {
  const status = error.status || 500;
  res.status(status).json({
    error: error.message || "Internal server error.",
  });
});

module.exports = { app };
