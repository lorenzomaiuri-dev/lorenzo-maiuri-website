"use client";

import { useEffect } from "react";

type Props = { error: Error; reset: () => void };

/** Replaces the whole document, so it can't rely on the site's stylesheet. */
export default function GlobalError({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          padding: "3rem 1.5rem",
          boxSizing: "border-box",
          background: "#fbf8f2",
          color: "#17181c",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h1>The site failed to load.</h1>
        <p>Try again in a moment.</p>
        <button type="button" onClick={reset} style={{ font: "inherit", padding: "0.6rem 1.2rem" }}>
          Try again
        </button>
      </body>
    </html>
  );
}
