import Layout from '../../../../Layout/Layout';
import { PageHead, Panel, DataTable, Button, Badge, StatusBadge, KVGrid, FormGrid, FormField, inputClass } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { STORES, CURRENT_STOCK } from '../../data/mockData';
import { money } from '../../utils/format';

const STORE_TYPES = ['Warehouse', 'Main Pharmacy', 'Satellite', 'Ward Store', 'OT Store', 'Retail Counter'];

export default function StoreList() {
  const { openModal, closeModal, openDrawer, toast } = useUI();

  function addStoreModal() {
    console.log("Add Store Clicked");
    openModal({
      title: 'Add Store',
      subtitle: 'Store Management',
      body: (
        <FormGrid>
          <FormField label="Store Name" full>
            <input className={inputClass} placeholder="e.g. Paediatric Ward Store" />
          </FormField>
          <FormField label="Store Type">
            <select className={inputClass}>{STORE_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
          </FormField>
          <FormField label="Location">
            <input className={inputClass} placeholder="e.g. 2nd Floor, Block B" />
          </FormField>
          <FormField label="In-Charge">
            <input className={inputClass} placeholder="Name" />
          </FormField>
        </FormGrid>
      ),
      footer: (
        <>
          <Button onClick={closeModal}>Cancel</Button>
          <Button variant="primary" onClick={() => { toast('Store created'); closeModal(); }}>Save Store</Button>
        </>
      ),
    });
  }

  function openStoreDrawer(s) {
    const stockHere = CURRENT_STOCK.filter((c) => c.store === s.name);
    openDrawer({
      eyebrow: 'Store',
      title: s.name,
      subMono: s.code,
      tabs: {
        Overview: (
          <KVGrid pairs={[
            ['Type', <Badge tone="info">{s.type}</Badge>],
            ['Status', <StatusBadge status={s.status} />],
            ['Location', s.location],
            ['In-Charge', s.incharge],
            ['SKUs Stocked', new Set(stockHere.map((c) => c.itemId)).size],
            ['Stock Value', money(stockHere.reduce((a, c) => a + c.value, 0))],
          ]} />
        ),
        'Stock Snapshot': (
          <DataTable
            columns={[
              { key: 'itemName', label: 'Item' },
              { key: 'batchNo', label: 'Batch', render: (r) => <span className="mono">{r.batchNo}</span> },
              { key: 'qtyOnHand', label: 'Qty', align: 'right' },
              { key: 'value', label: 'Value', align: 'right', render: (r) => money(r.value) },
            ]}
            rows={stockHere}
            pageSize={20}
          />
        ),
      },
    });
  }

  const cols = [
    { key: 'code', label: 'Store Code', render: (r) => <span className="mono font-bold text-ink">{r.code}</span> },
    { key: 'name', label: 'Store Name', render: (r) => <span className="font-bold text-ink">{r.name}</span> },
    { key: 'type', label: 'Type', render: (r) => <Badge tone="info">{r.type}</Badge> },
    { key: 'location', label: 'Location' },
    { key: 'incharge', label: 'In-Charge' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Store List"
        subtitle="All physical and virtual stores where inventory is held."
        actions={<Button variant="primary" onClick={addStoreModal}>＋ Add Store</Button>}
      />
      <Panel title="Stores" flush>
        <DataTable columns={cols} rows={STORES} pageSize={12} searchable searchPlaceholder="Search stores…" onRowClick={openStoreDrawer} />
      </Panel>
    </div>
    </Layout>
  );
}
