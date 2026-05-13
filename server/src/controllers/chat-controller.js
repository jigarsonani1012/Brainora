const { chatStreamSchema } = require("../validators/chat");
const { streamChat } = require("../services/chat-service");

async function streamReply(req, res) {
  const payload = chatStreamSchema.parse(req.body);

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();

  try {
    await streamChat({
      provider: payload.provider,
      agentSlug: payload.agentSlug,
      messages: payload.messages,
      onDelta: (delta) => {
        res.write(`data: ${JSON.stringify({ delta })}\n\n`);
      },
    });

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    res.write(`data: ${JSON.stringify({ error: error.message || "Streaming failed." })}\n\n`);
    res.end();
  }
}

module.exports = { streamReply };
