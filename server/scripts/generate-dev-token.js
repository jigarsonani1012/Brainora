const jwt = require("jsonwebtoken");
const { env } = require("../src/config/env");

const token = jwt.sign(
  {
    sub: "brainora-dev-admin",
    email: "admin@brainora.ai",
    role: "ADMIN",
    name: "Brainora Dev Admin",
  },
  env.jwtSecret,
  { expiresIn: "7d" }
);

console.log(token);
