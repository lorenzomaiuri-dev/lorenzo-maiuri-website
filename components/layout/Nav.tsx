"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useContactModal } from "@/lib/context/contact-modal-context";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/chat", label: "LorenzoBot" },
];

export default function Nav() {
  const pathname = usePathname();
  const { openModal } = useContactModal();

  return (
    <div className="bg-accent text-ink">
      <nav
        aria-label="Main"
        className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5"
      >
        <Link href="/" className="font-bold text-[1.1rem] tracking-tight">
          Lorenzo Maiuri
        </Link>
        <div className="flex items-center gap-5 sm:gap-7 text-[0.95rem]">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`underline-offset-[0.35em] decoration-2 hover:underline ${active ? "underline" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={openModal}
            className="underline-offset-[0.35em] decoration-2 hover:underline cursor-pointer"
          >
            Contact
          </button>
          <ThemeToggle />
        </div>
      </nav>
    </div>
  );
}
