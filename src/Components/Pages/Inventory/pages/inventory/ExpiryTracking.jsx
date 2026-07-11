import Layout from '../../../../Layout/Layout';
import { PageHead, KpiCard, Panel, DataTable, Button } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { BATCHES } from '../../data/mockData';
import { fmtDate, daysBetween, TODAY } from '../../utils/format';

const BUCKETS = [
  { label: 'Expired', test: (b) => b.status === 'Expired', tone: 'down' },
  { label: '≤ 30 Days', test: (b) => b.status !== 'Expired' && daysBetween(TODAY, b.expDate) <= 30 && daysBetween(TODAY, b.expDate) >= 0, tone: 'down' },
  { label: '31–60 Days', test: (b) => b.status !== 'Expired' && daysBetween(TODAY, b.expDate) > 30 && daysBetween(TODAY, b.expDate) <= 60, tone: 'warn' },
  { label: '61–90 Days', test: (b) => b.status !== 'Expired' && daysBetween(TODAY, b.expDate) > 60 && daysBetween(TODAY, b.expDate) <= 90, tone: 'warn' },
  { label: '> 90 Days', test: (b) => b.status !== 'Expired' && daysBetween(TODAY, b.expDate) > 90, tone: 'up' },
];

export default function ExpiryTracking() {
  const { toast } = useUI();
  const allRows = BATCHES.filter((b) => b.status !== 'Recalled').sort((a, b) => a.expDate - b.expDate);

  const cols = [
    { key: 'itemName', label: 'Item' },
    { key: 'no', label: 'Batch', render: (r) => <span className="mono">{r.no}</span> },
    { key: 'store', label: 'Store' },
    { key: 'expDate', label: 'Expiry', render: (r) => fmtDate(r.expDate) },
    { key: 'daysLeft', label: 'Days Left', align: 'right', render: (r) => {
      const d = daysBetween(TODAY, r.expDate);
      const color = d < 0 || d <= 30 ? 'var(--critical)' : d <= 90 ? 'var(--warning)' : 'var(--success)';
      return <span className="font-bold" style={{ color }}>{d < 0 ? 'Expired' : `${d}d`}</span>;
    } },
    { key: 'qtyRemaining', label: 'Qty', align: 'right' },
    { key: 'act', label: 'Action', render: () => (
      <div className="flex gap-1.5">
        <Button size="sm" onClick={(e) => { e.stopPropagation(); toast('Batch sent to quarantine'); }}>Quarantine</Button>
        <Button size="sm" onClick={(e) => { e.stopPropagation(); toast('Return-to-supplier draft created'); }}>Return</Button>
      </div>
    ) },
  ];

  return (
    <Layout>
    <div>
      <PageHead title="Expiry Tracking" subtitle="Batches grouped by remaining shelf life, with direct quarantine and return actions." />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {BUCKETS.map((bk) => (
          <KpiCard key={bk.label} label={bk.label} value={BATCHES.filter(bk.test).length} tone={bk.tone} />
        ))}
      </div>
      <Panel title="Expiry Register" subtitle="Sorted by nearest expiry first" flush>
        <DataTable columns={cols} rows={allRows} pageSize={14} searchable searchPlaceholder="Search item, batch…" />
      </Panel>
    </div>
    </Layout>
  );
}
