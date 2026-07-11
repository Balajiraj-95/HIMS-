import Layout from '../../../../Layout/Layout';
import { PageHead, KpiCard, Panel, DataTable, Button, StatusBadge, KVGrid } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { FORMULARY } from '../../data/mockData';
import { fmtDate, addDays } from '../../utils/format';

export default function Formulary() {
  const { openDrawer, toast } = useUI();

  function openFormularyDrawer(f) {
    openDrawer({
      eyebrow: 'Formulary Entry',
      title: f.drug,
      subMono: f.generic,
      tabs: {
        Overview: (
          <KVGrid pairs={[
            ['Therapeutic Class', f.class],
            ['Status', <StatusBadge status={f.status} />],
            ['Approved By', f.approvedBy],
            ['Last Review Date', fmtDate(f.reviewDate)],
            ['Next Review Due', fmtDate(addDays(f.reviewDate, 365))],
            ['Restriction Notes', f.status === 'Restricted' ? 'Requires ID specialist approval' : '—'],
          ]} />
        ),
      },
    });
  }

  const cols = [
    { key: 'drug', label: 'Drug Name', render: (r) => (
      <>
        <span className="font-bold text-ink">{r.drug}</span>
        <div className="text-[11px] text-faint">{r.generic}</div>
      </>
    ) },
    { key: 'class', label: 'Therapeutic Class' },
    { key: 'status', label: 'Formulary Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'approvedBy', label: 'Approved By' },
    { key: 'reviewDate', label: 'Last Review', render: (r) => fmtDate(r.reviewDate) },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Formulary"
        subtitle="Pharmacy & Therapeutics (P&T) committee approved drug formulary status."
        actions={<Button variant="primary" onClick={() => toast('Formulary review submitted')}>＋ Submit for Review</Button>}
      />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <KpiCard label="Included" value={FORMULARY.filter((f) => f.status === 'Included').length} tone="up" />
        <KpiCard label="Restricted" value={FORMULARY.filter((f) => f.status === 'Restricted').length} tone="warn" />
        <KpiCard label="Non-Formulary" value={FORMULARY.filter((f) => f.status === 'Non-Formulary').length} tone="down" />
      </div>
      <Panel title="Formulary Register" flush>
        <DataTable columns={cols} rows={FORMULARY} pageSize={12} searchable searchPlaceholder="Search drugs…" onRowClick={openFormularyDrawer} />
      </Panel>
    </div>
    </Layout>
  );
}
