const OpenAI = require("openai");
const Anthropic = require("@anthropic-ai/sdk");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Groq = require("groq-sdk");
const { env } = require("../config/env");

function isConversationalPrompt(prompt = "") {
  return /^(hi|hello|hey|thanks|thank you|okay|ok|bye|goodbye|good morning|good evening)([.!]*)$/i.test(
    prompt.trim()
  );
}

function truncateText(value = "", limit = 280) {
  const normalized = String(value || "").replace(/\s+/g, " ").trim();
  if (normalized.length <= limit) {
    return normalized;
  }

  return `${normalized.slice(0, limit - 1)}...`;
}

function shouldKeepCompactContext(prompt = "") {
  return /\b(it|this|that|those|these|continue|expand|more|shorter|rewrite|improve|again|above|previous)\b/i.test(
    prompt
  );
}

function buildCompactMessages(messages = []) {
  const latestUserIndex = [...messages].map((message) => message.role).lastIndexOf("user");
  const latestUserMessage =
    latestUserIndex >= 0 ? messages[latestUserIndex] : messages[messages.length - 1];
  const previousTurn =
    latestUserIndex > 0 ? messages.slice(Math.max(0, latestUserIndex - 2), latestUserIndex) : [];
  const compact = [];

  if (latestUserMessage && shouldKeepCompactContext(latestUserMessage.content)) {
    const previousUser = [...previousTurn].reverse().find((message) => message.role === "user");
    const previousAssistant = [...previousTurn]
      .reverse()
      .find((message) => message.role === "assistant");

    if (previousUser) {
      compact.push({
        role: "system",
        content: `Previous user request summary: ${truncateText(previousUser.content, 220)}`,
      });
    }

    if (previousAssistant) {
      compact.push({
        role: "system",
        content: `Previous assistant answer summary: ${truncateText(previousAssistant.content, 260)}`,
      });
    }
  }

  if (latestUserMessage) {
    compact.push({
      role: latestUserMessage.role,
      content: truncateText(latestUserMessage.content, 4000),
    });
  }

  return compact;
}

function buildDemoReply({ agent, latestPrompt, previousAssistant }) {
  if (/^(thanks|thank you|ok|okay)([.!]*)$/i.test(latestPrompt.trim())) {
    return `You're welcome. If you want, I can keep going with ${agent.name.toLowerCase()} tasks or switch you to another Brainora agent.`;
  }

  if (isConversationalPrompt(latestPrompt) && /^(hi|hello|hey)/i.test(latestPrompt.trim())) {
    return `Hello. You're chatting with the ${agent.name}. Tell me what you want to accomplish and I'll help step by step.`;
  }

  const contextLine = previousAssistant
    ? "I also kept the conversation context in mind so the response stays relevant to your last message."
    : "I can continue as a focused specialist instead of giving random generic answers.";

  return [
    `You are using Brainora's ${agent.name} in demo-safe mode.`,
    contextLine,
    `Your latest request was: "${latestPrompt}"`,
    "Suggested next output:",
    "1. Clarify the goal in one sentence.",
    "2. Produce a structured answer aligned to the request.",
    "3. Offer the most useful next step, not a random list.",
  ].join("\n");
}

async function* streamDemoReply({ agent, messages }) {
  const latestPrompt = messages[messages.length - 1]?.content || "";
  const previousAssistant = [...messages].reverse().find((message) => message.role === "assistant")?.content;
  const reply = buildDemoReply({ agent, latestPrompt, previousAssistant });
  const chunks = reply.match(/.{1,24}/g) || [];

  for (const chunk of chunks) {
    await new Promise((resolve) => setTimeout(resolve, 30));
    yield chunk;
  }
}

async function* streamOpenAI({ model, apiKey, messages }) {
  const client = new OpenAI({ apiKey });
  const stream = await client.responses.stream({
    model,
    input: messages.map((message) => ({
      role: message.role,
      content: [{ type: "input_text", text: message.content }],
    })),
  });

  for await (const event of stream) {
    if (event.type === "response.output_text.delta" && event.delta) {
      yield event.delta;
    }
  }
}

async function* streamClaude({ model, apiKey, messages }) {
  const client = new Anthropic({ apiKey });
  const stream = await client.messages.stream({
    model,
    max_tokens: 1024,
    messages: messages
      .filter((message) => message.role !== "system")
      .map((message) => ({
        role: message.role,
        content: message.content,
      })),
    system: messages.find((message) => message.role === "system")?.content,
  });

  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta?.text) {
      yield event.delta.text;
    }
  }
}

async function* streamGemini({ model, apiKey, messages }) {
  const client = new GoogleGenerativeAI(apiKey);
  const geminiModel = client.getGenerativeModel({ model });
  const prompt = messages.map((message) => `${message.role}: ${message.content}`).join("\n");
  const result = await geminiModel.generateContentStream(prompt);

  for await (const chunk of result.stream) {
    const text = chunk.text();
    if (text) {
      yield text;
    }
  }
}

async function* streamGroq({ model, apiKey, messages }) {
  const client = new Groq({ apiKey });
  const stream = await client.chat.completions.create({
    model,
    messages: messages.map((message) => ({
      role: message.role,
      content: message.content,
    })),
    stream: true,
  });

  for await (const chunk of stream) {
    const delta = chunk.choices?.[0]?.delta?.content;
    if (delta) {
      yield delta;
    }
  }
}

async function* getProviderStream({ provider, messages, agent }) {
  const compactMessages = buildCompactMessages(messages);
  const enrichedMessages = [{ role: "system", content: agent.prompt }, ...compactMessages];

  if (provider === "openai" && env.providers.openai) {
    yield* streamOpenAI({
      model: env.models.openai,
      apiKey: env.providers.openai,
      messages: enrichedMessages,
    });
    return;
  }

  if (provider === "claude" && env.providers.claude) {
    yield* streamClaude({
      model: env.models.claude,
      apiKey: env.providers.claude,
      messages: enrichedMessages,
    });
    return;
  }

  if (provider === "gemini" && env.providers.gemini) {
    yield* streamGemini({
      model: env.models.gemini,
      apiKey: env.providers.gemini,
      messages: enrichedMessages,
    });
    return;
  }

  if (provider === "groq" && env.providers.groq) {
    yield* streamGroq({
      model: env.models.groq,
      apiKey: env.providers.groq,
      messages: enrichedMessages,
    });
    return;
  }

  yield* streamDemoReply({ agent, messages: compactMessages });
}

module.exports = { getProviderStream };
