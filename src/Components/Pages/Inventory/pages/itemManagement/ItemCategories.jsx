import { useNavigate } from 'react-router-dom';
import { PageHead, Panel, DataTable, Button, inputClass, FormGrid, FormField } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { CATEGORIES } from '../../data/mockData';
import Layout from '../../../../Layout/Layout';

export default function ItemCategories() {
  const navigate = useNavigate();
  const { openModal, closeModal, toast } = useUI();

  function addCategoryModal() {
    openModal({
      title: 'Add Category',
      subtitle: 'Item Categories',
      body: (
        <FormGrid>
          <FormField label="Category Name" full>
            <input className={inputClass} placeholder="e.g. Antifungals" />
          </FormField>
          <FormField label="Category Code">
            <input className={inputClass} placeholder="e.g. CAT-11" />
          </FormField>
          <FormField label="Parent Category">
            <select className={inputClass}>
              <option value="">— Top Level —</option>
              {CATEGORIES.filter((c) => !c.parent).map((c) => <option key={c.code}>{c.name}</option>)}
            </select>
          </FormField>
        </FormGrid>
      ),
      footer: (
        <>
          <Button onClick={closeModal}>Cancel</Button>
          <Button variant="primary" onClick={() => { toast('Category created'); closeModal(); }}>Save Category</Button>
        </>
      ),
    });
  }

  const cols = [
    { key: 'code', label: 'Code', render: (r) => <span className="mono font-bold text-ink">{r.code}</span> },
    { key: 'name', label: 'Category Name', render: (r) => (
      <>
        {r.parent && <span className="text-faint">↳ </span>}
        <span className="font-bold text-ink">{r.name}</span>
      </>
    ) },
    { key: 'parent', label: 'Parent', render: (r) => r.parent ? CATEGORIES.find((c) => c.code === r.parent)?.name : <span className="text-faint">— Top Level —</span> },
    { key: 'count', label: 'Items', align: 'right' },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Item Categories"
        subtitle="Therapeutic and functional classification hierarchy for all items."
        actions={<Button variant="primary" onClick={addCategoryModal}>＋ Add Category</Button>}
      />
      <Panel
        title="Category Tree"
        subtitle={`${CATEGORIES.filter((c) => !c.parent).length} top-level · ${CATEGORIES.filter((c) => c.parent).length} sub-categories`}
        flush
      >
        <DataTable
          columns={cols}
          rows={CATEGORIES}
          pageSize={20}
          searchable
          searchPlaceholder="Search categories…"
          onRowClick={() => navigate('/item-management/item-master')}
        />
      </Panel>
    </div>
    </Layout>
  );
}
