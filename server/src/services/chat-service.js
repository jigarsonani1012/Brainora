const { getAgentBySlug } = require("./agent-catalog");
const { getProviderStream } = require("./provider-service");

async function streamChat({ provider, agentSlug, messages, onDelta }) {
  const agent = getAgentBySlug(agentSlug);
  let fullReply = "";

  for await (const delta of getProviderStream({ provider, messages, agent })) {
    fullReply += delta;
    onDelta(delta);
  }

  return {
    agent,
    provider,
    reply: fullReply,
  };
}

module.exports = { streamChat };
