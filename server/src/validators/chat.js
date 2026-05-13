const { z } = require("zod");

const chatStreamSchema = z.object({
  agentSlug: z.string().min(1),
  provider: z.enum(["openai", "claude", "gemini", "groq", "demo"]).default("demo"),
  userId: z.string().optional(),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant", "system"]),
        content: z.string().min(1),
      })
    )
    .min(1),
});

module.exports = { chatStreamSchema };
