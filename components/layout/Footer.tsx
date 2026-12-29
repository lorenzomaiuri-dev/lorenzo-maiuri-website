import Link from "next/link";
import { profile } from "@/lib/data/profile";

export default function Footer() {
  return (
    <footer className="mt-24">
      <div className="bg-deep text-white">
        <div className="wrap py-16 sm:py-20 text-center">
          <p className="heading">Have a system to build, or one to fix?</p>
          <p className="mx-auto mt-4 max-w-[48ch] text-white/90">
            Write me a few lines, or book half an hour to talk it through.
          </p>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 font-bold">
            <a
              href={`mailto:${profile.contact.email}`}
              className="rounded-full bg-white text-[#1c2733] px-6 py-3 hover:opacity-90"
            >
              Send an email
            </a>
            <a
              href={profile.contact.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-4"
            >
              Book a call
            </a>
          </p>
        </div>
      </div>
      <div className="wrap py-8 flex flex-wrap justify-between gap-x-10 gap-y-3 text-[0.92rem] text-muted">
        <span>
          {profile.meta.name}, {profile.meta.location}
        </span>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {profile.meta.social.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <a href="/cv/cv.pdf" className="hover:text-accent">
            CV (PDF)
          </a>
          <Link href="/terminal" className="hover:text-accent">
            Terminal version
          </Link>
        </div>
      </div>
    </footer>
  );
}
