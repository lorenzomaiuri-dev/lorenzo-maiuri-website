type Props = {
  title: React.ReactNode;
  children?: React.ReactNode;
};

export default function PageHeader({ title, children }: Props) {
  return (
    <header className="wrap pt-16 sm:pt-24 text-center">
      <h1 className="display mx-auto max-w-[20ch]">{title}</h1>
      {children && (
        <div className="mx-auto mt-6 max-w-[58ch] text-[1.1rem] text-muted">{children}</div>
      )}
    </header>
  );
}
