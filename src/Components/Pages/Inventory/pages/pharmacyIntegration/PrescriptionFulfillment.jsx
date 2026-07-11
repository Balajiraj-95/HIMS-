import { useState } from 'react';
import { PageHead, KpiCard, Panel, DataTable, Button, StatusBadge, KVGrid } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { PRESCRIPTIONS as INITIAL_RX } from '../../data/mockData';
import { fmtDate } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

export default function PrescriptionFulfillment() {
  const { openDrawer, closeDrawer, toast } = useUI();
  const [prescriptions, setPrescriptions] = useState(INITIAL_RX);

  function beginFulfillment(id) {
    setPrescriptions((list) => list.map((p) => (p.id === id ? { ...p, status: 'Partially Fulfilled' } : p)));
    toast('Fulfillment started — routed to dispensing');
    closeDrawer();
  }

  function openDrawerFor(p) {
    openDrawer({
      eyebrow: 'Prescription',
      title: p.no,
      subMono: p.patient,
      tabs: {
        Overview: (
          <div>
            <KVGrid pairs={[
              ['Status', <StatusBadge status={p.status} />],
              ['Patient', p.patient],
              ['Prescriber', p.prescriber],
              ['Date', fmtDate(p.date)],
              ['Items Prescribed', p.items],
            ]} />
            {p.status === 'Pending' && (
              <>
                <div className="my-4 h-px bg-border-soft" />
                <Button variant="primary" size="sm" onClick={() => beginFulfillment(p.id)}>Begin Fulfillment</Button>
              </>
            )}
          </div>
        ),
      },
    });
  }

  const cols = [
    { key: 'no', label: 'Prescription No.', render: (r) => <span className="mono font-bold text-ink">{r.no}</span> },
    { key: 'patient', label: 'Patient' },
    { key: 'prescriber', label: 'Prescriber' },
    { key: 'date', label: 'Date', render: (r) => fmtDate(r.date) },
    { key: 'items', label: 'Items', align: 'right' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead title="Prescription Fulfillment" subtitle="Track prescriptions from receipt through to full dispensing." />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <KpiCard label="Pending" value={prescriptions.filter((p) => p.status === 'Pending').length} tone="warn" />
        <KpiCard label="Partially Fulfilled" value={prescriptions.filter((p) => p.status === 'Partially Fulfilled').length} tone="warn" />
        <KpiCard label="Fulfilled" value={prescriptions.filter((p) => p.status === 'Fulfilled').length} tone="up" />
      </div>
      <Panel title="Prescriptions" flush>
        <DataTable columns={cols} rows={prescriptions} pageSize={12} searchable searchPlaceholder="Search prescriptions…" onRowClick={openDrawerFor} />
      </Panel>
    </div>
    </Layout>
  );
}
