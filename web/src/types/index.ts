export type ProviderKey = "openai" | "claude" | "gemini" | "groq" | "demo";

export type AgentCategory =
  | "universal"
  | "developer"
  | "writing"
  | "research"
  | "marketing"
  | "startup"
  | "study"
  | "career"
  | "design"
  | "finance"
  | "automation";

export interface AgentDefinition {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: AgentCategory;
  recommendedProvider: ProviderKey;
  systemPrompt: string;
  accent: string;
  icon: string;
  starters: string[];
  capabilities: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: string;
}

export interface ChatSession {
  id: string;
  title: string;
  agentSlug: string;
  provider: ProviderKey;
  messages: ChatMessage[];
  updatedAt: string;
}

export interface DashboardMetric {
  label: string;
  value: string;
  hint: string;
}

export interface StreamRequest {
  agentSlug: string;
  provider: ProviderKey;
  messages: Array<Pick<ChatMessage, "role" | "content">>;
  userId?: string;
}
