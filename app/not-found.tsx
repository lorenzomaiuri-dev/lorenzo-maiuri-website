import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = { title: "Page not found | Lorenzo Maiuri" };

export default function NotFound() {
  return (
    <PageHeader title="This page doesn't exist.">
      <p>
        It may have moved when I rebuilt the site.{" "}
        <Link href="/work" className="font-semibold underline underline-offset-4">
          See all projects
        </Link>{" "}
        or{" "}
        <Link href="/" className="font-semibold underline underline-offset-4">
          go to the home page
        </Link>
        .
      </p>
    </PageHeader>
  );
}
