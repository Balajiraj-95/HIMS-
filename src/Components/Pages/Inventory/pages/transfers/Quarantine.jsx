import { useState } from 'react';
import { PageHead, KpiCard, Panel, DataTable, Button, StatusBadge } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { QUARANTINE as INITIAL_QUARANTINE } from '../../data/mockData';
import { fmtDate } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

export default function Quarantine() {
  const { toast } = useUI();
  const [rows, setRows] = useState(INITIAL_QUARANTINE);

  function act(id, status) {
    setRows((list) => list.map((q) => (q.id === id ? { ...q, status } : q)));
    toast(status === 'Released' ? 'Stock released back to active inventory' : 'Stock routed for disposal');
  }

  const cols = [
    { key: 'item', label: 'Item' },
    { key: 'batchNo', label: 'Batch', render: (r) => <span className="mono">{r.batchNo}</span> },
    { key: 'store', label: 'Store' },
    { key: 'qty', label: 'Qty', align: 'right' },
    { key: 'reason', label: 'Reason' },
    { key: 'quarantineDate', label: 'Quarantined On', render: (r) => fmtDate(r.quarantineDate) },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'act', label: 'Action', render: (r) => r.status === 'Under Review' ? (
      <div className="flex gap-1.5">
        <Button size="sm" onClick={(e) => { e.stopPropagation(); act(r.id, 'Released'); }}>Release</Button>
        <Button size="sm" variant="danger" onClick={(e) => { e.stopPropagation(); act(r.id, 'Disposed'); }}>Dispose</Button>
      </div>
    ) : '—' },
  ];

  return (
    <Layout>
    <div>
      <PageHead title="Quarantine" subtitle="Stock held out of active circulation pending quality, recall or expiry review." />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <KpiCard label="Under Review" value={rows.filter((q) => q.status === 'Under Review').length} tone="warn" />
        <KpiCard label="Released" value={rows.filter((q) => q.status === 'Released').length} tone="up" />
        <KpiCard label="Disposed" value={rows.filter((q) => q.status === 'Disposed').length} tone="down" />
      </div>
      <Panel title="Quarantined Stock" flush>
        <DataTable columns={cols} rows={rows} pageSize={12} searchable searchPlaceholder="Search quarantined stock…" />
      </Panel>
    </div>
    </Layout>
  );
}
