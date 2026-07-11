import { useState } from 'react';
import { PageHead, Panel, DataTable, Button, Badge, StatusBadge, KVGrid } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { RETURNS_FROM_PATIENT as INITIAL_RFP } from '../../data/mockData';
import { fmtDate } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

export default function ReturnFromPatient() {
  const { openDrawer, closeDrawer, toast } = useUI();
  const [returns, setReturns] = useState(INITIAL_RFP);

  function updateStatus(id, status) {
    setReturns((list) => list.map((r) => (r.id === id ? { ...r, status } : r)));
    toast(status === 'Approved - Restocked' ? 'Item restocked to inventory' : 'Item routed for disposal');
    closeDrawer();
  }

  function openDrawerFor(r) {
    openDrawer({
      eyebrow: 'Return From Patient',
      title: r.no,
      subMono: r.item,
      tabs: {
        Overview: (
          <div>
            <KVGrid pairs={[
              ['Status', <StatusBadge status={r.status} />],
              ['Ward / Ref', r.ref],
              ['Item', r.item],
              ['Batch', <span className="mono">{r.batchNo}</span>],
              ['Quantity', r.qty],
              ['Condition', <Badge tone={r.condition === 'Good' ? 'success' : 'critical'}>{r.condition}</Badge>],
              ['Reason', r.reason],
              ['Date', fmtDate(r.date)],
            ]} />
            {r.status === 'Pending Review' && (
              <>
                <div className="my-4 h-px bg-border-soft" />
                <div className="flex gap-2">
                  <Button variant="primary" size="sm" onClick={() => updateStatus(r.id, 'Approved - Restocked')}>Approve & Restock</Button>
                  <Button variant="danger" size="sm" onClick={() => updateStatus(r.id, 'Approved - Disposed')}>Approve & Dispose</Button>
                </div>
              </>
            )}
          </div>
        ),
      },
    });
  }

  const cols = [
    { key: 'no', label: 'Return No.', render: (r) => <span className="mono font-bold text-ink">{r.no}</span> },
    { key: 'ref', label: 'Ward / Patient Ref' },
    { key: 'item', label: 'Item' },
    { key: 'batchNo', label: 'Batch', render: (r) => <span className="mono">{r.batchNo}</span> },
    { key: 'qty', label: 'Qty', align: 'right' },
    { key: 'condition', label: 'Condition', render: (r) => <Badge tone={r.condition === 'Good' ? 'success' : 'critical'}>{r.condition}</Badge> },
    { key: 'reason', label: 'Reason' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Return From Patient"
        subtitle="Unused medication returned by wards or discharged patients."
        actions={<Button variant="primary" onClick={() => toast('Return recorded')}>＋ Record Return</Button>}
      />
      <Panel title="Patient Returns" flush>
        <DataTable columns={cols} rows={returns} pageSize={12} searchable searchPlaceholder="Search returns…" onRowClick={openDrawerFor} />
      </Panel>
    </div>
    </Layout>
  );
}
