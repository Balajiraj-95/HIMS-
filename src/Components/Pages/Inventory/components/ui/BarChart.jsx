// data: [{label, value, color?}]
export default function BarChart({ data }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex h-[120px] items-end gap-2 pt-2.5">
      {data.map((d, i) => {
        const h = Math.round((d.value / max) * 100);
        return (
          <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="text-[10.5px] font-bold text-ink-soft">{d.value}</div>
            <div
              className="w-full rounded-t"
              style={{ height: `${h}px`, background: d.color || 'var(--primary)' }}
            />
            <div className="text-[10px] text-muted">{d.label}</div>
          </div>
        );
      })}
    </div>
  );
}
