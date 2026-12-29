import Link from "next/link";
import Layers from "@/components/home/Layers";
import SelectedWork from "@/components/home/SelectedWork";
import StackDrawing from "@/components/home/StackDrawing";
import { profile } from "@/lib/data/profile";
import { DESCRIPTION, pageMetadata, ROLE, TAGLINE } from "@/lib/site";

export const metadata = pageMetadata({ path: "", description: DESCRIPTION });

export default function Home() {
  return (
    <>
      <header className="wrap pt-12 sm:pt-16 grid items-center gap-x-12 gap-y-14 md:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="display max-w-[15ch]">{TAGLINE}</h1>
          <p className="mt-6 text-[1.15rem] leading-normal max-w-[46ch] text-muted">
            I&apos;m Lorenzo, an {ROLE} based in Italy. I work on backends, cloud infrastructure and
            AI systems, usually all three in the same project.
          </p>
          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/work" className="button">
              See the work
            </Link>
            <a href="/cv/cv.pdf" className="link">
              Download CV
            </a>
          </p>
        </div>
        <StackDrawing />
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
            <Link href="/chat" className="link">
              LorenzoBot
            </Link>{" "}
            knows my projects and links to its sources.
          </p>
        </div>
      </section>
    </>
  );
}
