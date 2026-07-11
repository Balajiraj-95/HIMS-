import { SectionLanding } from '../../components/ui';
import { ITEMS, CATEGORIES, FORMULARY } from '../../data/mockData';

export default function ItemManagementLanding() {
  return (
    <SectionLanding
      title="Item Management"
      subtitle="Master data for all pharmacy and consumable items, category taxonomy, and clinical formulary."
      kpis={[
        { label: 'Total Items', value: ITEMS.length },
        { label: 'Active Items', value: ITEMS.filter((i) => i.status === 'Active').length },
        { label: 'Categories', value: CATEGORIES.length },
        { label: 'Formulary Entries', value: FORMULARY.length },
      ]}
      cards={[
        { icon: '📦', title: 'Item Master', desc: 'Create and maintain item records — dosage form, strength, UOM, reorder rules and pricing.', meta: `${ITEMS.length} items`, to: '/item-management/item-master' },
        { icon: '🗂', title: 'Item Categories', desc: 'Therapeutic and functional category hierarchy used for classification and reporting.', meta: `${CATEGORIES.length} categories`, to: '/item-management/item-categories' },
        { icon: '📋', title: 'Formulary', desc: 'Hospital drug formulary status, P&T committee approvals and review schedule.', meta: `${FORMULARY.length} entries`, to: '/item-management/formulary' },
      ]}
    />
  );
}
