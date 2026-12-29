import Link from "next/link";
import { profile } from "@/lib/data/profile";

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-24">
      <div className="wrap py-14 sm:py-20">
        <p className="heading max-w-[20ch]">Have a system to build, or one to fix?</p>
        <p className="mt-5 text-[1.15rem]">
          <a
            href={`mailto:${profile.contact.email}`}
            className="underline underline-offset-4 decoration-2 decoration-accent hover:text-accent"
          >
            {profile.contact.email}
          </a>
          <span className="text-white/70"> or </span>
          <a
            href={profile.contact.calUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 decoration-2 decoration-accent hover:text-accent"
          >
            book a 30-minute call
          </a>
        </p>

        <div className="mt-16 flex flex-wrap justify-between gap-x-10 gap-y-4 text-[0.95rem] text-white/75">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {profile.meta.social.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline underline-offset-4"
              >
                {link.label}
              </a>
            ))}
            <a href="/cv/cv.pdf" className="hover:text-white hover:underline underline-offset-4">
              CV (PDF)
            </a>
            <Link href="/terminal" className="hover:text-white hover:underline underline-offset-4">
              Terminal version
            </Link>
          </div>
          <span>{profile.meta.location}</span>
        </div>
      </div>
    </footer>
  );
}
