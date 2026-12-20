// Page title + gray description on one line, like the reference's top bar.
export default function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 pb-6">
      <h1 className="text-[15px] font-semibold text-ink">{title}</h1>
      <p className="text-[14px] text-muted">{description}</p>
    </div>
  );
}
