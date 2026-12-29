import PageHeader from "@/components/layout/PageHeader";
import CommandReference from "@/components/terminal/CommandReference";
import TerminalApp from "@/components/terminal/TerminalApp";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/terminal",
  title: "Terminal",
  description: "Lorenzo Maiuri's website, from the command line.",
  image: { title: "Terminal", subtitle: "The same site, from the command line" },
});

export default function TerminalPage() {
  return (
    <>
      <PageHeader title="Terminal">
        The same site, from the command line. Type <strong>help</strong> to start, Tab to complete.
      </PageHeader>
      <div className="wrap mt-12 sm:mt-16">
        <TerminalApp />
        <CommandReference />
      </div>
    </>
  );
}
