import { useState } from 'react';
import { PageHead, Panel, DataTable, Button, StatusBadge, KVGrid } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { GRNS as INITIAL_GRNS } from '../../data/mockData';
import { fmtDate } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

export default function GRN() {
  const { openDrawer, closeDrawer, toast } = useUI();
  const [grns, setGrns] = useState(INITIAL_GRNS);

  function updateGRN(id, status) {
    setGrns((list) => list.map((g) => (g.id === id ? { ...g, status } : g)));
    toast(status === 'Accepted' ? 'Stock posted to inventory' : 'Consignment rejected — return workflow started');
    closeDrawer();
  }

  function openGRNDrawer(g) {
    openDrawer({
      eyebrow: 'Goods Receipt Note',
      title: g.no,
      subMono: `${g.supplier} · ${fmtDate(g.receivedDate)}`,
      tabs: {
        Overview: (
          <div>
            <KVGrid pairs={[
              ['Status', <StatusBadge status={g.status} />],
              ['PO Reference', <span className="mono">{g.poNo}</span>],
              ['Supplier', g.supplier],
              ['Received Date', fmtDate(g.receivedDate)],
              ['Received By', g.receivedBy],
              ['Line Items', g.lines.length],
            ]} />
            {g.status === 'Pending QC' && (
              <>
                <div className="my-4 h-px bg-border-soft" />
                <div className="flex gap-2">
                  <Button variant="primary" size="sm" onClick={() => updateGRN(g.id, 'Accepted')}>Accept — Post to Stock</Button>
                  <Button variant="danger" size="sm" onClick={() => updateGRN(g.id, 'Rejected')}>Reject Consignment</Button>
                </div>
              </>
            )}
          </div>
        ),
        'Received Lines': (
          <DataTable
            columns={[
              { key: 'item', label: 'Item' },
              { key: 'batchNo', label: 'Batch No.', render: (r) => <span className="mono">{r.batchNo}</span> },
              { key: 'expiry', label: 'Expiry', render: (r) => fmtDate(r.expiry) },
              { key: 'qty', label: 'Ordered', align: 'right' },
              { key: 'received', label: 'Received', align: 'right' },
            ]}
            rows={g.lines}
            pageSize={20}
          />
        ),
      },
    });
  }

  const cols = [
    { key: 'no', label: 'GRN No.', render: (r) => <span className="mono font-bold text-ink">{r.no}</span> },
    { key: 'poNo', label: 'PO Ref.', render: (r) => <span className="mono">{r.poNo}</span> },
    { key: 'supplier', label: 'Supplier' },
    { key: 'receivedDate', label: 'Received', render: (r) => fmtDate(r.receivedDate) },
    { key: 'receivedBy', label: 'Received By' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Goods Receipt Note (GRN)"
        subtitle="Physical receipt records against purchase orders, with batch & expiry capture."
        actions={<Button variant="primary" onClick={() => toast('Select a Purchase Order to receive against')}>＋ New GRN</Button>}
      />
      <Panel title="All GRNs" flush>
        <DataTable columns={cols} rows={grns} pageSize={12} searchable searchPlaceholder="Search GRNs…" onRowClick={openGRNDrawer} />
      </Panel>
    </div>
    </Layout>
  );
}
