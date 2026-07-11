export default function Timeline({ items }) {
  return (
    <div className="mt-1.5">
      {items.map((it, i) => (
        <div key={i} className="relative flex gap-3 pb-4 last:pb-0">
          {i !== items.length - 1 && (
            <span className="absolute left-[5px] top-4 bottom-0 w-px bg-border" />
          )}
          <span
            className={`mt-0.5 h-[11px] w-[11px] flex-shrink-0 rounded-full border-2 ${
              it.muted ? 'border-[#EEF0F3] bg-faint' : 'border-primary-light bg-primary'
            }`}
          />
          <div>
            <div className="text-[12.5px] font-bold text-ink">{it.title}</div>
            <div className="mt-0.5 text-[11px] text-muted">{it.meta}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
