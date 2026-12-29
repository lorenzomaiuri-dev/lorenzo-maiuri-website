const LEFT: [string, string][] = [
  ["help", "list all commands"],
  ["ls [--status]", "list current directory"],
  ["cd <dir>", "change directory"],
  ["cat <file>", "print file contents"],
  ["open <file>", "open in standard view"],
  ["tree", "show full site map"],
  ["whoami", "about Lorenzo, short form"],
];

const RIGHT: [string, string][] = [
  ["./hire", "start contact flow"],
  ["./cv", "download CV pdf"],
  ["stack [--core]", "show tech stack"],
  ["availability", "current booking window"],
  ["theme dark|light", "switch site theme"],
  ["clear", "clear screen (ctrl+l)"],
  ["exit", "back to standard view"],
];

export default function CommandReference() {
  return (
    <section>
      <h2 className="heading">Commands</h2>
      <dl className="mt-6 grid gap-x-12 sm:grid-cols-2">
        {[...LEFT, ...RIGHT].map(([cmd, desc]) => (
          <div key={cmd} className="grid grid-cols-[10.5rem_1fr] border-t border-line py-2">
            <dt className="font-mono text-[0.88rem]">{cmd}</dt>
            <dd className="text-muted">{desc}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
