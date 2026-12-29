import type { ArchDiagram as ArchDiagramData } from "@/lib/types";

export default function ArchDiagram({ data }: { data: ArchDiagramData }) {
  return (
    <figure className="my-10 border border-line rounded-[6px] overflow-hidden">
      <figcaption className="border-b border-line px-4 py-2.5 font-semibold">
        {data.title}
      </figcaption>
      <ol className="grid sm:grid-cols-3">
        {data.flow.map((node, i) => (
          <li
            key={node.name}
            className={`px-4 py-4 ${i > 0 ? "border-t sm:border-t-0 sm:border-l border-line" : ""}`}
          >
            <span className="block font-semibold">{node.name}</span>
            <span className="block text-[0.95rem] text-muted">{node.description}</span>
          </li>
        ))}
      </ol>
      {data.subNodes && (
        <div className="bg-surface border-t border-line px-4 py-4">
          <p className="font-semibold">The coordinator&apos;s agents</p>
          <ul className="mt-2 grid gap-x-8 gap-y-3 sm:grid-cols-3">
            {data.subNodes.map((sub) => (
              <li key={sub.label}>
                <span className="block font-semibold">{sub.label}</span>
                <span className="block text-[0.95rem]">{sub.description}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  );
}
