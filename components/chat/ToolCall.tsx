import type { ToolCallEventData } from "@/lib/types/chat-protocol";

function formatInput(input: Record<string, unknown>): string {
  const raw = Object.entries(input)
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join(", ");
  return raw.length > 80 ? `${raw.slice(0, 77)}…` : raw;
}

export default function ToolCall({ toolCall }: { toolCall: ToolCallEventData }) {
  return (
    <li className="font-mono text-[0.82rem] break-words">
      {toolCall.tool}({formatInput(toolCall.input)})
    </li>
  );
}
