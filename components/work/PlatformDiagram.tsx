const STEPS = [
  { name: "Newspaper pages", note: "from the publisher" },
  { name: "Processing", note: "finds each article on the page" },
  { name: "Content and search", note: "PostgreSQL, Elasticsearch" },
  { name: "API and login", note: "Python, Ory Hydra" },
  { name: "Web and mobile", note: "readers tap and open articles" },
];

export default function PlatformDiagram() {
  return (
    <figure>
      <div className="border border-line rounded-[6px] overflow-hidden">
        <p className="border-b border-line px-4 py-2.5 font-semibold">
          The customer&apos;s own cloud account, on AWS or GCP
        </p>
        <ol className="grid md:grid-cols-5">
          {STEPS.map((step, i) => (
            <li
              key={step.name}
              className={`px-4 py-4 md:min-h-32 ${i > 0 ? "border-t md:border-t-0 md:border-l border-line" : ""}`}
            >
              <span className="block font-semibold leading-tight">{step.name}</span>
              <span className="mt-1.5 block text-[0.88rem] leading-snug text-muted">
                {step.note}
              </span>
            </li>
          ))}
        </ol>
        <p className="bg-accent text-on-accent px-4 py-3">
          <span className="font-semibold">Shared platform:</span> Kubernetes, Argo CD, Workflows and
          Events, Terraform, Helm, OpenTelemetry
        </p>
      </div>
      <figcaption className="mt-3 text-[0.9rem] text-muted">
        Simplified. The blue part is the same for every customer.
      </figcaption>
    </figure>
  );
}
