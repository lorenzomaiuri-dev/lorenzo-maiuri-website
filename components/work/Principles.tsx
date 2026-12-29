import { IconFeather, IconNotes, IconUsers } from "@tabler/icons-react";
import { profile } from "@/lib/data/profile";

const ICONS = [IconFeather, IconNotes, IconUsers];

export default function Principles() {
  return (
    <section className="band">
      <div className="wrap py-16 sm:py-20">
        <h2 className="heading">How I work</h2>
        <ul className="mt-9 grid gap-x-10 gap-y-9 md:grid-cols-3">
          {profile.principles.map((p, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <li key={p.title}>
                <Icon size={32} className="text-accent" aria-hidden="true" />
                <h3 className="mt-3 text-[1.15rem] font-extrabold">{p.title}</h3>
                <p className="mt-1.5 text-muted">{p.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
