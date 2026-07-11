export default function PageHead({ title, subtitle, actions }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
      <div>
        <div className="text-xl md:text-[21px] font-extrabold tracking-tight text-ink">{title}</div>
        {subtitle ? <div className="mt-1 max-w-xl text-[13px] text-muted">{subtitle}</div> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}
