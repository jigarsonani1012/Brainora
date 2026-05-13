const { prisma } = require("../utils/prisma");
const { verifyToken } = require("../utils/tokens");
const { env } = require("../config/env");

async function auth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: "Authentication required." });
  }

  try {
    const payload = verifyToken(token);
    let user = null;

    try {
      user = await prisma.user.findUnique({ where: { id: payload.sub } });
    } catch {
      user = null;
    }

    if (!user) {
      if (env.nodeEnv !== "production") {
        req.user = {
          id: payload.sub,
          email: payload.email,
          role: payload.role || "ADMIN",
          name: payload.name || "Brainora Dev User",
        };
        return next();
      }

      return res.status(401).json({ error: "User not found." });
    }

    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ error: "Invalid token." });
  }
}

function requireAdmin(req, res, next) {
  if (req.user?.role !== "ADMIN") {
    return res.status(403).json({ error: "Admin access required." });
  }

  return next();
}

module.exports = { auth, requireAdmin };
