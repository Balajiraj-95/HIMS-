import { useMemo, useState } from 'react';
import EmptyState from './EmptyState';

/**
 * Generic, reusable data table.
 *
 * @param {Array<{key:string,label:string,align?:'left'|'right'|'center',render?:(row)=>ReactNode}>} columns
 * @param {Array<object>} rows
 * @param {object} [opts]
 * @param {number} [opts.pageSize=10]
 * @param {(row)=>void} [opts.onRowClick]
 * @param {boolean} [opts.searchable=false] - shows a live text-search box above the table
 * @param {string} [opts.searchPlaceholder]
 * @param {ReactNode} [opts.extraFilter] - extra filter control(s) rendered next to the search box
 */
export default function DataTable({
  columns,
  rows,
  pageSize = 10,
  onRowClick,
  searchable = false,
  searchPlaceholder = 'Search this list…',
  extraFilter = null,
}) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!searchable || !query.trim()) return rows;
    const q = query.toLowerCase().trim();
    return rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q));
  }, [rows, query, searchable]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const shown = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const table = !filtered.length ? (
    <EmptyState />
  ) : (
    <>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[12.8px]">
          <thead>
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  className="sticky top-0 whitespace-nowrap border-b border-border bg-surface-2 px-3.5 py-2.5 text-[10.8px] font-bold uppercase tracking-wide text-muted"
                  style={{ textAlign: c.align || 'left' }}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((row, i) => (
              <tr
                key={row.id ?? i}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={`border-b border-border-soft last:border-0 ${onRowClick ? 'cursor-pointer hover:bg-surface-2' : ''}`}
              >
                {columns.map((c) => (
                  <td key={c.key} className="whitespace-nowrap px-3.5 py-2.5 align-middle text-ink-soft" style={{ textAlign: c.align || 'left' }}>
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-soft px-[18px] py-3 text-[11.5px] text-muted">
        <span>
          Showing <b className="text-ink-soft">{shown.length}</b> of <b className="text-ink-soft">{filtered.length}</b> records
        </span>
        {totalPages > 1 && (
          <div className="flex gap-1">
            {Array.from({ length: totalPages }).slice(0, 5).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`h-[26px] w-[26px] rounded border text-[11.5px] ${
                  currentPage === i + 1 ? 'border-primary bg-primary text-white' : 'border-border bg-white text-muted'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );

  if (!searchable) return table;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 border-b border-border-soft bg-surface-2 px-[18px] py-3">
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          placeholder={searchPlaceholder}
          className="min-w-[200px] rounded-md border border-border bg-white px-2.5 py-1.5 text-[12.5px] text-ink-soft outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {extraFilter}
        <div className="flex-1" />
        <span className="text-[11px] font-semibold text-muted">
          {filtered.length} record{filtered.length === 1 ? '' : 's'}
        </span>
      </div>
      {table}
    </div>
  );
}
