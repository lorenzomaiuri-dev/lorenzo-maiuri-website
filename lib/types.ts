/* ─── Projects ───────────────────────────────────────────────────────── */

export type ProjectStatus = "in-progress" | "live" | "delivered";
export type ProjectType = "client" | "personal" | "open-source";
/** Section of the work page */
export type ProjectCategory = "platform" | "ai-agents" | "data-infra";

export type Decision = {
  title: string;
  description: string;
};

export type ResultCard = {
  value: string; // "Streamed"
  label: string;
  context?: string;
};

export type ArchDiagram = {
  title: string;
  flow: { name: string; description: string }[];
  subNodes?: { label: string; description: string }[];
};

export type CaseStudy = {
  challenge: string;
  pullQuote?: string;
  approach: string;
  architecture?: ArchDiagram;
  decisions: Decision[];
  results: ResultCard[];
  retrospective?: string;
  stack: {
    label: string;
    items: string[];
  }[];
};

export type Project = {
  slug: string;
  title: string;
  /** Display string, e.g. "AI · agents · cloud" */
  tags: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  type: ProjectType;
  client?: string;
  role: string;
  year: string;
  duration?: string;
  description: string;
  /** Shorter text for the home page */
  summary?: string;
  result?: string;
  stack: string[];
  hasCaseStudy?: boolean;
  caseStudy?: CaseStudy;
};

export type HuggingFaceModel = {
  tag: string;
  name: string;
  description: string;
  footer: string;
  year: string;
  url: string;
};

/* ─── Profile ────────────────────────────────────────────────────────── */

export type TimelineItem = {
  dateRange: string;
  role: string;
  org: string;
  description: string;
};

export type Principle = {
  title: string;
  description: string;
};

export type CredentialItem = {
  title: string;
  org: string;
  year: string;
};

export type SocialLink = {
  label: string;
  url: string;
};

export type ProfileMeta = {
  name: string;
  /** Path of the portrait in /public, once there is one */
  photo?: string;
  location: string;
  remote: string;
  languages: string;
  availability: string;
  social: SocialLink[];
};

/** Only used in the ContactModal — separate from bio data */
export type ContactMeta = {
  email: string;
  calUrl: string;
};

export type ProfileData = {
  meta: ProfileMeta;
  contact: ContactMeta;
  timeline: TimelineItem[];
  education: TimelineItem[];
  principles: Principle[];
  credentials: CredentialItem[];
};

/* ─── Stack ──────────────────────────────────────────────────────────── */

export type StackItem = {
  name: string;
  core?: boolean;
};

export type StackGroup = {
  label: string;
  items: StackItem[];
  primary?: boolean;
};

/* ─── Chat ───────────────────────────────────────────────────────────── */

export type ChatbotMeta = {
  model: string;
  agentType: string;
  memory: string;
  suggestedPrompts: string[];
};

/* ─── Terminal ───────────────────────────────────────────────────────── */

export type TerminalNode =
  | { type: "file"; name: string; content: string; executable?: boolean }
  | { type: "dir"; name: string; children: TerminalNode[] };

/* ─── Chat messages (used by useChatbot hook) ────────────────────────── */

export type Message = {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  action?: ChatResponseAction;
};

/* ─── Chat API (preserved from existing backend) ─────────────────────── */

export type ChatRequest = {
  chatId: string | null;
  message: string;
};

export type ChatResponseAction = {
  action_type: string;
  data: Record<string, unknown>;
};

export type ChatResponse = {
  message: string;
  chatId: string;
  action?: ChatResponseAction;
  error?: string;
};
