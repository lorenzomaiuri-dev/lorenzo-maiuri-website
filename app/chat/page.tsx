import ChatApp from "@/components/chat/ChatApp";
import PageHeader from "@/components/layout/PageHeader";
import { chatbotMeta } from "@/lib/data/chatbot-meta";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/chat",
  title: "LorenzoBot",
  description:
    "Ask LorenzoBot about Lorenzo Maiuri's projects, skills and availability. It links to its sources.",
  image: "chat",
});

export default function ChatPage() {
  return (
    <>
      <PageHeader title="Ask LorenzoBot">
        An assistant I built that knows my projects, skills and availability. It searches them
        before answering and links to what it used.
      </PageHeader>
      <div className="wrap mt-12 sm:mt-16">
        <ChatApp />
        <p className="mt-4 max-w-[70ch] text-[0.95rem] text-muted">
          Conversations are saved so the bot can remember the thread, and answers are generated with{" "}
          {chatbotMeta.model} or a lighter Gemini model. Google may use them to improve its
          products, so please don&apos;t share personal or confidential information.
        </p>
      </div>
    </>
  );
}
