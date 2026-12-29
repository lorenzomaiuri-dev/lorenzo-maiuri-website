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
    <div className="sticky top-0 z-40 border-b border-line bg-canvas/95">
      <nav aria-label="Main" className="wrap flex flex-wrap items-center gap-x-7 gap-y-2 py-3.5">
        <Link href="/" className="order-1 mr-auto font-extrabold text-[1.1rem]">
          Lorenzo Maiuri
        </Link>
        <div className="order-3 sm:order-2 flex w-full sm:w-auto items-center justify-between gap-3 sm:gap-7 text-[0.95rem] font-semibold">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`underline-offset-[0.35em] decoration-1 hover:underline ${active ? "underline" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={openModal}
            className="rounded-full bg-accent text-on-accent px-4 py-1.5 cursor-pointer hover:opacity-90"
          >
            Contact
          </button>
        </div>
        <div className="order-2 sm:order-3 flex">
          <ThemeToggle />
        </div>
      </nav>
    </div>
  );
}
