import Layout from '../../../../Layout/Layout';
import { PageHead, KpiCard, Panel, DataTable, StatusBadge, KVGrid, Button } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { BATCHES } from '../../data/mockData';
import { fmtDate } from '../../utils/format';

export default function BatchManagement() {
  const { openDrawer, toast } = useUI();

  function openBatchDrawer(b) {
    openDrawer({
      eyebrow: 'Batch',
      title: b.no,
      subMono: b.itemName,
      tabs: {
        Overview: (
          <div>
            <KVGrid pairs={[
              ['Status', <StatusBadge status={b.status} />],
              ['Item', b.itemName],
              ['Store', b.store],
              ['Mfg. Date', fmtDate(b.mfgDate)],
              ['Expiry Date', fmtDate(b.expDate)],
              ['Supplier', b.supplier],
              ['Qty Received', b.qtyReceived],
              ['Qty Remaining', b.qtyRemaining],
            ]} />
            {b.status === 'Active' && (
              <>
                <div className="my-4 h-px bg-border-soft" />
                <Button size="sm" onClick={() => toast('Batch flagged for quarantine review')}>Flag for Review</Button>
              </>
            )}
          </div>
        ),
      },
    });
  }

  const cols = [
    { key: 'no', label: 'Batch No.', render: (r) => <span className="mono font-bold text-ink">{r.no}</span> },
    { key: 'itemName', label: 'Item' },
    { key: 'mfgDate', label: 'Mfg Date', render: (r) => fmtDate(r.mfgDate) },
    { key: 'expDate', label: 'Expiry', render: (r) => fmtDate(r.expDate) },
    { key: 'qtyReceived', label: 'Received', align: 'right' },
    { key: 'qtyRemaining', label: 'Remaining', align: 'right' },
    { key: 'supplier', label: 'Supplier' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead title="Batch Management" subtitle="Every batch received into inventory, tracked from receipt to depletion." />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <KpiCard label="Active Batches" value={BATCHES.filter((b) => b.status === 'Active').length} tone="up" />
        <KpiCard label="Quarantined" value={BATCHES.filter((b) => b.status === 'Quarantined').length} tone="warn" />
        <KpiCard label="Expired" value={BATCHES.filter((b) => b.status === 'Expired').length} tone="down" />
        <KpiCard label="Recalled" value={BATCHES.filter((b) => b.status === 'Recalled').length} tone="down" />
      </div>
      <Panel title="All Batches" flush>
        <DataTable columns={cols} rows={BATCHES} pageSize={14} searchable searchPlaceholder="Search batch no., item…" onRowClick={openBatchDrawer} />
      </Panel>
    </div>
    </Layout>
  );
}
