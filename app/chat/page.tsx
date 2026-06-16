import type { Metadata } from "next";
import ChatApp from "@/components/chat/ChatApp";

export const metadata: Metadata = {
  title: "Chat",
  description:
    "LorenzoBot — AI assistant trained on my work, stack, and approach. Ask about projects, availability, or how I approach a problem.",
  alternates: { canonical: "https://lorenzomaiuri.dev/chat" },
  openGraph: {
    title: "Chat with LorenzoBot — Lorenzo Maiuri",
    description: "Ask about projects, stack, availability, or how I approach a problem.",
    url: "https://lorenzomaiuri.dev/chat",
    siteName: "Lorenzo Maiuri",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og?title=Chat&subtitle=Talk+to+LorenzoBot",
        width: 1200,
        height: 630,
        alt: "LorenzoBot — AI assistant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og?title=Chat&subtitle=Talk+to+LorenzoBot"],
  },
};

export default function ChatPage() {
  return <ChatApp />;
}
