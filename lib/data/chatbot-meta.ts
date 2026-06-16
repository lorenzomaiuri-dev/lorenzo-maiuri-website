import type { ChatbotMeta } from "@/lib/types";

export const chatbotMeta: ChatbotMeta = {
  model: "Gemini 3.5 Flash",
  agentType: "multi-agent",
  memory: "session",
  suggestedPrompts: [
    "Show me a production AI project",
    "What's your experience with LLMs and RAG?",
    "Are you available for new projects?",
    "How do you typically engage with clients?",
    "Do you work with .NET or enterprise stacks?",
  ],
};
