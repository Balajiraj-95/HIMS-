export function FilterSelect({ label, options = [], ...props }) {
  return (
    <select
      aria-label={label}
      className="rounded-md border border-border bg-white px-2.5 py-1.5 text-[12.5px] text-ink-soft outline-none focus:border-primary"
      {...props}
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

export default function FiltersBar({ children, tag }) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-border-soft bg-surface-2 px-[18px] py-3">
      {children}
      <div className="flex-1" />
      {tag ? <span className="text-[11px] font-semibold text-muted">{tag}</span> : null}
    </div>
  );
}
