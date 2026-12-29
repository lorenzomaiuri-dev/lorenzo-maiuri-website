import Image from "next/image";
import Link from "next/link";
import Layers from "@/components/home/Layers";
import SelectedWork from "@/components/home/SelectedWork";
import Principles from "@/components/work/Principles";
import { profile } from "@/lib/data/profile";
import { DESCRIPTION, pageMetadata, ROLE, TAGLINE } from "@/lib/site";

export const metadata = pageMetadata({ path: "", description: DESCRIPTION });

export default function Home() {
  return (
    <>
      <header
        className={`wrap pt-16 sm:pt-24 text-center ${profile.meta.photo ? "" : "pb-20 sm:pb-28"}`}
      >
        <h1 className="display">
          {profile.meta.name}
          <span className="block text-accent">{ROLE}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[56ch] text-[1.15rem] text-muted">
          {TAGLINE} Backends, cloud infrastructure and AI systems, usually all three in the same
          project.
        </p>
        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Link href="/work" className="button">
            See my work
          </Link>
          <a href="/cv/cv.pdf" className="link">
            Download CV
          </a>
        </p>
        {profile.meta.photo && (
          <Image
            src={profile.meta.photo}
            alt="Lorenzo Maiuri"
            width={720}
            height={720}
            className="mx-auto mt-12 w-full max-w-[22rem] h-auto"
            priority
          />
        )}
      </header>

      <Layers />
      <SelectedWork />
      <Principles />

      <section className="wrap pt-16 sm:pt-20">
        <div className="mx-auto max-w-[62ch]">
          <h2 className="heading">Working together</h2>
          <div className="mt-6 space-y-5 text-[1.1rem]">
            <p>
              Most of my projects last months: I join a team, or take a product from the first
              version to production and stay to run it. I&apos;m taking on new work from{" "}
              {profile.meta.availability}, remotely across the EU.
            </p>
            <p>
              Smaller things work too. If your team writes a lot of code with AI and you&apos;re not
              sure how it&apos;s holding up, I can review it and work through the fixes with them.
            </p>
            <p>
              Not sure what to ask?{" "}
              <Link href="/chat" className="link">
                LorenzoBot
              </Link>{" "}
              knows my projects and links to its sources.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
