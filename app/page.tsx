import Link from "next/link";
import Layers from "@/components/home/Layers";
import SelectedWork from "@/components/home/SelectedWork";
import { profile } from "@/lib/data/profile";
import { DESCRIPTION, pageMetadata, ROLE, TAGLINE } from "@/lib/site";

export const metadata = pageMetadata({ path: "", description: DESCRIPTION });

export default function Home() {
  return (
    <>
      <header className="bg-accent text-ink">
        <div className="wrap pt-10 pb-14 sm:pt-16 sm:pb-20">
          <h1 className="display text-[clamp(2.9rem,9.2vw,7rem)] max-w-[13ch]">{TAGLINE}</h1>
          <div className="mt-10 sm:mt-14 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="text-[1.2rem] leading-normal max-w-[46ch]">
              I&apos;m Lorenzo, an {ROLE} based in Italy. I work on backends, cloud infrastructure
              and AI systems, usually all three in the same project.
            </p>
            <p className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/work" className="button">
                See the work
              </Link>
              <a
                href="/cv/cv.pdf"
                className="font-semibold underline underline-offset-4 decoration-2"
              >
                Download CV
              </a>
            </p>
          </div>
        </div>
      </header>

      <Layers />
      <SelectedWork />

      <section className="wrap mt-24 sm:mt-32 grid gap-x-12 gap-y-6 md:grid-cols-[1fr_2fr]">
        <h2 className="heading">Working together</h2>
        <div className="max-w-[60ch] space-y-5 text-[1.1rem]">
          <p>
            Most of my projects last months: I join a team, or take a product from the first version
            to production and stay to run it. I&apos;m taking on new work from{" "}
            {profile.meta.availability}, remotely across the EU.
          </p>
          <p>
            Smaller things work too. If your team writes a lot of code with AI and you&apos;re not
            sure how it&apos;s holding up, I can review it and work through the fixes with them.
          </p>
          <p>
            Not sure what to ask?{" "}
            <Link href="/chat" className="link font-semibold">
              LorenzoBot
            </Link>{" "}
            knows my projects and links to its sources.
          </p>
        </div>
      </section>
    </>
  );
}
