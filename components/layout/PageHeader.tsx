type Props = {
  title: React.ReactNode;
  children?: React.ReactNode;
};

export default function PageHeader({ title, children }: Props) {
  return (
    <header>
      <div className="wrap pt-14 sm:pt-20">
        <h1 className="display max-w-[20ch]">{title}</h1>
        {children && (
          <div className="mt-5 text-[1.15rem] leading-normal max-w-[58ch] text-muted">
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
