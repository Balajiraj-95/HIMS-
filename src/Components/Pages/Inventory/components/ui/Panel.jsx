export default function Panel({ title, subtitle, headExtra, flush = false, className = '', children }) {
  return (
    <div className={`mb-5 overflow-hidden rounded-[10px] border border-border bg-white ${className}`}>
      {(title || headExtra) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-soft px-[18px] py-[15px]">
          <div>
            <div className="text-[14.5px] font-bold text-ink">{title}</div>
            {subtitle ? <div className="mt-0.5 text-[11.5px] text-muted">{subtitle}</div> : null}
          </div>
          {headExtra ? <div>{headExtra}</div> : null}
        </div>
      )}
      <div className={flush ? '' : 'p-[18px]'}>{children}</div>
    </div>
  );
}
