import Layout from '../../../../Layout/Layout';
import { PageHead, KpiCard, Panel, DataTable, Button, StatusBadge, KVGrid, FormGrid, FormField, SectionDivider, inputClass } from '../../components/UI';
import { useUI } from '../../context/UIContext';
import { ITEMS, CATEGORIES, CURRENT_STOCK, BATCHES, SUPPLIERS, seedShuffle } from '../../data/mockData';
import { money, rand } from '../../utils/format';

const FORMS = ['Tablet', 'Capsule', 'Injection', 'Syrup', 'IV Fluid', 'Inhaler', 'Ointment', 'Suture', 'Consumable', 'Vaccine'];
const STORAGE_CONDITIONS = ['Room Temperature (15-25°C)', 'Refrigerated (2-8°C)', 'Cool & Dry, Protect from Light'];

function ItemForm({ item }) {
  const it = item || {};
  return (
    <FormGrid>
      <FormField label="Item Name" full>
        <input className={inputClass} defaultValue={it.name} placeholder="e.g. Paracetamol 500mg Tab" />
      </FormField>
      <FormField label="Generic Name">
        <input className={inputClass} defaultValue={it.generic} />
      </FormField>
      <FormField label="Category">
        <select className={inputClass} defaultValue={CATEGORIES.find((c) => c.code === it.category)?.name}>
          {CATEGORIES.map((c) => <option key={c.code}>{c.name}</option>)}
        </select>
      </FormField>
      <FormField label="Dosage Form">
        <select className={inputClass} defaultValue={it.form}>
          {FORMS.map((f) => <option key={f}>{f}</option>)}
        </select>
      </FormField>
      <FormField label="Strength">
        <input className={inputClass} defaultValue={it.strength} placeholder="e.g. 500mg" />
      </FormField>
      <FormField label="Unit of Measure">
        <input className={inputClass} defaultValue={it.uom} placeholder="e.g. Strip of 10" />
      </FormField>
      <FormField label="HSN Code">
        <input className={inputClass} defaultValue={it.hsn} />
      </FormField>
      <FormField label="Storage Condition" full>
        <select className={inputClass} defaultValue={it.storageCondition}>
          {STORAGE_CONDITIONS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </FormField>
      <SectionDivider>Reorder Rules</SectionDivider>
      <FormField label="Reorder Level">
        <input type="number" className={inputClass} defaultValue={it.reorderLevel || 100} />
      </FormField>
      <FormField label="Reorder Quantity">
        <input type="number" className={inputClass} defaultValue={it.reorderQty || 200} />
      </FormField>
      <FormField label="Maximum Level">
        <input type="number" className={inputClass} defaultValue={it.maxLevel || 400} />
      </FormField>
      <FormField label="Unit Cost (₹)">
        <input type="number" className={inputClass} defaultValue={it.unitCost || 0} />
      </FormField>
      <div className="col-span-full flex items-center gap-2 text-[12.5px] font-semibold text-ink-soft">
        <input type="checkbox" defaultChecked={it.controlled} className="h-4 w-4" />
        <label>Controlled substance — requires dual sign-off</label>
      </div>
    </FormGrid>
  );
}

export default function ItemMaster() {
  const { openModal, closeModal, openDrawer, toast } = useUI();

  function itemDetailTabs(item) {
    const stockRows = CURRENT_STOCK.filter((s) => s.itemId === item.id);
    const batchRows = BATCHES.filter((b) => b.itemId === item.id);
    return {
      Overview: (
        <div>
          <KVGrid pairs={[
            ['Item Code', <span className="mono">{item.code}</span>],
            ['Status', <StatusBadge status={item.status} />],
            ['Generic Name', item.generic],
            ['Category', CATEGORIES.find((c) => c.code === item.category)?.name || '—'],
            ['Dosage Form', item.form],
            ['Strength', item.strength],
            ['Unit of Measure', item.uom],
            ['Manufacturer', item.manufacturer],
            ['HSN Code', <span className="mono">{item.hsn}</span>],
            ['Storage Condition', item.storageCondition],
            ['Unit Cost', money(item.unitCost)],
            ['Controlled Substance', item.controlled ? <StatusBadge status="Restricted" /> : '—'],
          ]} />
          <div className="mt-5 border-t border-border-soft pt-3 text-[11px] font-extrabold uppercase tracking-wide text-faint">Reorder Rules</div>
          <div className="mt-2.5">
            <KVGrid pairs={[
              ['Reorder Level', `${item.reorderLevel} units`],
              ['Reorder Qty', `${item.reorderQty} units`],
              ['Maximum Level', `${item.maxLevel} units`],
              ['Total On Hand', `${stockRows.reduce((a, s) => a + s.qtyOnHand, 0)} units`],
            ]} />
          </div>
          <div className="my-4 h-px bg-border-soft" />
          <div className="flex gap-2">
            <Button variant="primary" size="sm" onClick={() => editItemModal(item)}>Edit Item</Button>
            <Button size="sm" onClick={() => toast('Item marked inactive')}>Deactivate</Button>
          </div>
        </div>
      ),
      'Stock by Store': (
        <DataTable
          columns={[
            { key: 'store', label: 'Store' },
            { key: 'batchNo', label: 'Batch', render: (r) => <span className="mono">{r.batchNo}</span> },
            { key: 'qtyOnHand', label: 'On Hand', align: 'right' },
            { key: 'qtyReserved', label: 'Reserved', align: 'right' },
            { key: 'qtyAvailable', label: 'Available', align: 'right' },
            { key: 'value', label: 'Value', align: 'right', render: (r) => money(r.value) },
          ]}
          rows={stockRows}
          pageSize={20}
        />
      ),
      Batches: (
        <DataTable
          columns={[
            { key: 'no', label: 'Batch No.', render: (r) => <span className="mono">{r.no}</span> },
            { key: 'mfgDate', label: 'Mfg Date', render: (r) => new Date(r.mfgDate).toLocaleDateString('en-GB') },
            { key: 'expDate', label: 'Expiry', render: (r) => new Date(r.expDate).toLocaleDateString('en-GB') },
            { key: 'qtyRemaining', label: 'Qty Remaining', align: 'right' },
            { key: 'supplier', label: 'Supplier' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
          rows={batchRows}
          pageSize={20}
        />
      ),
      Suppliers: (
        <DataTable
          columns={[
            { key: 'name', label: 'Supplier' },
            { key: 'code', label: 'Code', render: (r) => <span className="mono">{r.code}</span> },
            { key: 'rating', label: 'Rating', align: 'right', render: (r) => `★ ${r.rating}` },
            { key: 'leadTime', label: 'Lead Time', align: 'right', render: (r) => `${r.leadTime} days` },
          ]}
          rows={seedShuffle(SUPPLIERS).slice(0, rand(2, 4))}
          pageSize={10}
        />
      ),
    };
  }

  function openItemDrawer(item) {
    openDrawer({ eyebrow: 'Item Master', title: item.name, subMono: item.code, tabs: itemDetailTabs(item) });
  }

  function editItemModal(item) {
    openModal({
      title: 'Edit Item',
      subtitle: <span className="mono">{item.code}</span>,
      wide: true,
      body: <ItemForm item={item} />,
      footer: (
        <>
          <Button onClick={closeModal}>Cancel</Button>
          <Button variant="primary" onClick={() => { toast('Item updated'); closeModal(); }}>Save Changes</Button>
        </>
      ),
    });
  }

  function addItemModal() {
    openModal({
      title: 'Add New Item',
      subtitle: 'Item Master · create a new inventory item',
      wide: true,
      body: <ItemForm />,
      footer: (
        <>
          <Button onClick={closeModal}>Cancel</Button>
          <Button variant="primary" onClick={() => { toast('Item created successfully'); closeModal(); }}>Save Item</Button>
        </>
      ),
    });
  }

  const cols = [
    { key: 'code', label: 'Item Code', render: (r) => <span className="mono font-bold text-ink">{r.code}</span> },
    { key: 'name', label: 'Item Name', render: (r) => (
      <>
        <span className="font-bold text-ink">{r.name}</span>
        <div className="text-[11px] text-faint">{r.generic}</div>
      </>
    ) },
    { key: 'category', label: 'Category', render: (r) => CATEGORIES.find((c) => c.code === r.category)?.name || '—' },
    { key: 'form', label: 'Form' },
    { key: 'strength', label: 'Strength' },
    { key: 'uom', label: 'UOM' },
    { key: 'reorderLevel', label: 'Reorder Lvl', align: 'right' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Item Master"
        subtitle="Master catalog of all pharmaceutical and consumable items."
        actions={
          <>
            <Button>⇩ Export</Button>
            <Button variant="primary" onClick={addItemModal}>＋ Add Item</Button>
          </>
        }
      />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <KpiCard label="Total Items" value={ITEMS.length} />
        <KpiCard label="Active" value={ITEMS.filter((i) => i.status === 'Active').length} tone="up" />
        <KpiCard label="Discontinued" value={ITEMS.filter((i) => i.status === 'Discontinued').length} tone="down" />
        <KpiCard label="Controlled Substances" value={ITEMS.filter((i) => i.controlled).length} delta="Dual sign-off required" tone="warn" />
      </div>
      <Panel title="All Items" flush>
        <DataTable
          columns={cols}
          rows={ITEMS}
          pageSize={12}
          searchable
          searchPlaceholder="Search by name, code, category, manufacturer…"
          onRowClick={openItemDrawer}
        />
      </Panel>
    </div>
    </Layout>
  );
}
