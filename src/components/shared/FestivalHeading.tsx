export function FestivalHeading({ label, title, children }: {
  label?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return <div className="rf-heading">
    {label && <p className="rf-kicker">{label}</p>}
    <h1>{title}</h1>
    {children && <div className="rf-intro">{children}</div>}
  </div>;
}
