import { useState } from 'react';
import { PageHead, Panel, DataTable, Button, StatusBadge, KVGrid } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { STOCK_COUNTS as INITIAL_COUNTS } from '../../data/mockData';
import { fmtDate } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

export default function PhysicalStockCount() {
  const { openDrawer, closeDrawer, toast } = useUI();
  const [counts, setCounts] = useState(INITIAL_COUNTS);

  function approveVariance(id) {
    setCounts((list) => list.map((c) => (c.id === id ? { ...c, status: 'Variance Approved' } : c)));
    toast('Variance approved — stock ledger adjusted');
    closeDrawer();
  }

  function openCountDrawer(c) {
    openDrawer({
      eyebrow: 'Physical Stock Count',
      title: c.no,
      subMono: `${c.store} · ${fmtDate(c.scheduledDate)}`,
      tabs: {
        Overview: (
          <div>
            <KVGrid pairs={[
              ['Status', <StatusBadge status={c.status} />],
              ['Store', c.store],
              ['Scheduled Date', fmtDate(c.scheduledDate)],
              ['Counted By', c.countedBy],
              ['Lines Counted', c.lines.length],
              ['Net Variance', `${c.lines.reduce((a, l) => a + l.variance, 0)} units`],
            ]} />
            <div className="mt-5 text-[11px] font-extrabold uppercase tracking-wide text-faint">Variance Detail</div>
            <div className="mt-2.5">
              <DataTable
                columns={[
                  { key: 'item', label: 'Item' },
                  { key: 'systemQty', label: 'System Qty', align: 'right' },
                  { key: 'countedQty', label: 'Counted Qty', align: 'right' },
                  { key: 'variance', label: 'Variance', align: 'right', render: (r) => (
                    <span className="font-bold" style={{ color: r.variance < 0 ? 'var(--critical)' : r.variance > 0 ? 'var(--success)' : 'var(--muted)' }}>
                      {r.variance > 0 ? '+' : ''}{r.variance}
                    </span>
                  ) },
                ]}
                rows={c.lines}
                pageSize={12}
              />
            </div>
            {c.status === 'Completed' && (
              <>
                <div className="my-4 h-px bg-border-soft" />
                <Button variant="primary" size="sm" onClick={() => approveVariance(c.id)}>Approve Variance & Post Adjustment</Button>
              </>
            )}
          </div>
        ),
      },
    });
  }

  const cols = [
    { key: 'no', label: 'Count Sheet No.', render: (r) => <span className="mono font-bold text-ink">{r.no}</span> },
    { key: 'store', label: 'Store' },
    { key: 'scheduledDate', label: 'Scheduled Date', render: (r) => fmtDate(r.scheduledDate) },
    { key: 'countedBy', label: 'Counted By' },
    { key: 'lines', label: 'Lines', align: 'right', render: (r) => r.lines.length },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Physical Stock Count"
        subtitle="Cycle counts reconciling system quantities against physically counted stock."
        actions={<Button variant="primary" onClick={() => toast('Count sheet scheduled')}>＋ Schedule Count</Button>}
      />
      <Panel title="Count Sheets" flush>
        <DataTable columns={cols} rows={counts} pageSize={12} searchable searchPlaceholder="Search count sheets…" onRowClick={openCountDrawer} />
      </Panel>
    </div>
    </Layout>
  );
}
