"use client";

import { IconMoon, IconSun } from "@tabler/icons-react";

/** The current theme lives on <html data-theme>, set before paint in app/layout.tsx. */
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="p-1 -mr-1 cursor-pointer"
    >
      <IconMoon size={18} className="dark:hidden" aria-hidden="true" />
      <IconSun size={18} className="hidden dark:block" aria-hidden="true" />
    </button>
  );
}
