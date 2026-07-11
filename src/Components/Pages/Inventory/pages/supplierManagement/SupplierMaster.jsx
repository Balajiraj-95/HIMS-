import { useNavigate } from 'react-router-dom';
import { PageHead, Panel, DataTable, Button, StatusBadge, KVGrid, FormGrid, FormField, inputClass } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { SUPPLIERS, ITEMS, seedShuffle } from '../../data/mockData';
import { money } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

const CATEGORIES = ['Pharmaceutical Distributor', 'Surgical Consumables', 'Manufacturer (Direct)', 'Vaccine Distributor'];

export default function SupplierMaster() {
  const navigate = useNavigate();
  const { openModal, closeModal, openDrawer, toast } = useUI();

  function addSupplierModal() {
    openModal({
      title: 'Add Supplier',
      subtitle: 'Supplier Management',
      body: (
        <FormGrid>
          <FormField label="Supplier Name" full>
            <input className={inputClass} placeholder="Company name" />
          </FormField>
          <FormField label="Category">
            <select className={inputClass}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          </FormField>
          <FormField label="Contact Person">
            <input className={inputClass} />
          </FormField>
          <FormField label="Phone">
            <input className={inputClass} placeholder="+91 9XXXXXXXXX" />
          </FormField>
          <FormField label="Email">
            <input className={inputClass} />
          </FormField>
          <FormField label="GST No.">
            <input className={inputClass} />
          </FormField>
        </FormGrid>
      ),
      footer: (
        <>
          <Button onClick={closeModal}>Cancel</Button>
          <Button variant="primary" onClick={() => { toast('Supplier added'); closeModal(); }}>Save Supplier</Button>
        </>
      ),
    });
  }

  function openSupplierDrawer(s) {
    const itemsSupplied = seedShuffle(ITEMS).slice(0, s.itemsSupplied > 10 ? 10 : s.itemsSupplied);
    openDrawer({
      eyebrow: 'Supplier',
      title: s.name,
      subMono: s.code,
      tabs: {
        Overview: (
          <KVGrid pairs={[
            ['Status', <StatusBadge status={s.status} />],
            ['Category', s.category],
            ['Contact Person', s.contact],
            ['Phone', s.phone],
            ['Email', s.email],
            ['GST No.', <span className="mono">{s.gst}</span>],
            ['Overall Rating', `★ ${s.rating} / 5`],
            ['Items Supplied', s.itemsSupplied],
          ]} />
        ),
        'Items Supplied': (
          <DataTable
            columns={[
              { key: 'code', label: 'Code', render: (r) => <span className="mono">{r.code}</span> },
              { key: 'name', label: 'Item Name' },
              { key: 'unitCost', label: 'Last Rate', align: 'right', render: (r) => money(r.unitCost) },
            ]}
            rows={itemsSupplied}
            pageSize={10}
          />
        ),
        Performance: (
          <div>
            <KVGrid pairs={[
              ['On-Time Delivery', `${s.onTime}%`],
              ['Rejection Rate', `${s.rejection}%`],
              ['Avg. Lead Time', `${s.leadTime} days`],
              ['Overall Score', `★ ${s.rating}`],
            ]} />
            <div className="my-4 h-px bg-border-soft" />
            <Button size="sm" onClick={() => navigate('/supplier-management/supplier-performance')}>View full scorecard →</Button>
          </div>
        ),
      },
    });
  }

  const cols = [
    { key: 'code', label: 'Code', render: (r) => <span className="mono font-bold text-ink">{r.code}</span> },
    { key: 'name', label: 'Supplier Name', render: (r) => (
      <>
        <span className="font-bold text-ink">{r.name}</span>
        <div className="text-[11px] text-faint">{r.category}</div>
      </>
    ) },
    { key: 'contact', label: 'Contact Person' },
    { key: 'phone', label: 'Phone' },
    { key: 'gst', label: 'GST No.', render: (r) => <span className="mono">{r.gst}</span> },
    { key: 'rating', label: 'Rating', align: 'right', render: (r) => `★ ${r.rating}` },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Supplier Master"
        subtitle="Registered pharmaceutical and consumable suppliers."
        actions={<Button variant="primary" onClick={addSupplierModal}>＋ Add Supplier</Button>}
      />
      <Panel title="All Suppliers" flush>
        <DataTable columns={cols} rows={SUPPLIERS} pageSize={12} searchable searchPlaceholder="Search suppliers…" onRowClick={openSupplierDrawer} />
      </Panel>
    </div>
    </Layout>
  );
}
