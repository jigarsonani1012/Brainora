const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const env = {
  port: Number(process.env.PORT || 5051),
  nodeEnv: process.env.NODE_ENV || "development",
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  jwtSecret: process.env.JWT_SECRET || "brainora-dev-secret",
  databaseUrl:
    process.env.DATABASE_URL ||
    "postgresql://postgres:postgres@localhost:5432/brainora?schema=public",
  redisUrl: process.env.REDIS_URL || "redis://localhost:6379",
  uploadDir: process.env.UPLOAD_DIR || "uploads",
  providers: {
    openai: process.env.OPENAI_API_KEY || "",
    claude: process.env.CLAUDE_API_KEY || "",
    gemini: process.env.GEMINI_API_KEY || "",
    groq: process.env.GROQ_API_KEY || "",
  },
  models: {
    openai: process.env.OPENAI_MODEL || "gpt-4.1-mini",
    claude: process.env.CLAUDE_MODEL || "claude-3-5-sonnet-latest",
    gemini: process.env.GEMINI_MODEL || "gemini-2.0-flash",
    groq: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
  },
};

module.exports = { env };
