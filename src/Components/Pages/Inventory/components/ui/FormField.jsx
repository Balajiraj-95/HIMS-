export function FormGrid({ columns = 2, children }) {
  return (
    <div className={`grid grid-cols-1 ${columns === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-3.5`}>
      {children}
    </div>
  );
}

export function FormField({ label, hint, full, children }) {
  return (
    <div className={`flex flex-col gap-1.5 ${full ? 'md:col-span-full' : ''}`}>
      <label className="text-[11.5px] font-bold text-ink-soft">
        {label} {hint ? <span className="font-normal text-[10.5px] text-faint">{hint}</span> : null}
      </label>
      {children}
    </div>
  );
}

export function SectionDivider({ children }) {
  return (
    <div className="col-span-full mt-0.5 border-t border-border-soft pt-3.5 text-[11px] font-extrabold uppercase tracking-wide text-faint">
      {children}
    </div>
  );
}

export const inputClass =
  'rounded-md border border-border bg-white px-2.5 py-2 text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';
