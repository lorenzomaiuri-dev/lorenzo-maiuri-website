type Props = {
  title: React.ReactNode;
  children?: React.ReactNode;
};

/** Yellow band at the top of every page, continuing the one behind the nav. */
export default function PageHeader({ title, children }: Props) {
  return (
    <header className="bg-accent text-ink">
      <div className="wrap pt-10 pb-12 sm:pt-16 sm:pb-16">
        <h1 className="display text-[clamp(2.6rem,7vw,5rem)] max-w-[16ch]">{title}</h1>
        {children && (
          <div className="mt-6 text-[1.2rem] leading-normal max-w-[56ch]">{children}</div>
        )}
      </div>
    </header>
  );
}
