import { API_BASE_URL } from "./api";
import { StreamRequest } from "@/types";

export async function streamAgentReply(
  payload: StreamRequest,
  onChunk: (chunk: string) => void
) {
  const response = await fetch(`${API_BASE_URL}/chats/stream`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "text/event-stream",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok || !response.body) {
    throw new Error("Unable to start AI stream.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();

    if (done) {
      break;
    }

    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() || "";

    for (const event of events) {
      const line = event
        .split("\n")
        .find((entry) => entry.startsWith("data:"));

      if (!line) {
        continue;
      }

      const data = line.replace(/^data:\s*/, "");

      if (data === "[DONE]") {
        return;
      }

      const parsed = JSON.parse(data) as { delta?: string };

      if (parsed.delta) {
        onChunk(parsed.delta);
      }
    }
  }
}
