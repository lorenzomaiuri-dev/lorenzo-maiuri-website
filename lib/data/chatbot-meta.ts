import type { ChatbotMeta } from "@/lib/types";

export const chatbotMeta: ChatbotMeta = {
  model: "Gemini 3.8 Flash",
  agentType: "multi-agent",
  memory: "session",
  suggestedPrompts: [
    "What did you build on Kubernetes?",
    "How does the news chatbot avoid making things up?",
    "Are you available for new projects?",
  ],
};
