import Layout from '../../../../Layout/Layout';
import { PageHead, Panel, DataTable, Button } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { DISPENSING } from '../../data/mockData';
import { fmtDate } from '../../utils/format';

export default function Dispensing() {
  const { toast } = useUI();

  const cols = [
    { key: 'no', label: 'Dispense No.', render: (r) => <span className="mono font-bold text-ink">{r.no}</span> },
    { key: 'patientRef', label: 'Patient Ref.', render: (r) => <span className="mono">{r.patientRef}</span> },
    { key: 'item', label: 'Item' },
    { key: 'batchNo', label: 'Batch', render: (r) => <span className="mono">{r.batchNo}</span> },
    { key: 'qty', label: 'Qty', align: 'right' },
    { key: 'store', label: 'Store' },
    { key: 'dispensedBy', label: 'Dispensed By' },
    { key: 'date', label: 'Date', render: (r) => fmtDate(r.date) },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Dispensing"
        subtitle="Item-level dispensing records issued to inpatients and outpatients."
        actions={<Button variant="primary" onClick={() => toast('Dispense entry recorded')}>＋ Record Dispense</Button>}
      />
      <Panel title="Dispensing Log" flush>
        <DataTable columns={cols} rows={DISPENSING} pageSize={14} searchable searchPlaceholder="Search patient ref, item…" />
      </Panel>
    </div>
    </Layout>
  );
}
