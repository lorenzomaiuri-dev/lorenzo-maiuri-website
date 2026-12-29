"use client";

import { useEffect } from "react";
import PageHeader from "@/components/layout/PageHeader";

type Props = { error: Error; reset: () => void };

export default function ErrorPage({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageHeader title="This page failed to load.">
      <p>Try again. If it keeps happening, write to me and I&apos;ll fix it.</p>
      <button type="button" onClick={reset} className="button mt-6">
        Try again
      </button>
    </PageHeader>
  );
}
