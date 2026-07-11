import { SectionLanding } from '../../components/ui';
import { SUPPLIERS } from '../../data/mockData';

export default function SupplierManagementLanding() {
  const avgRating = (SUPPLIERS.reduce((a, s) => a + +s.rating, 0) / SUPPLIERS.length).toFixed(1);
  return (
    <SectionLanding
      title="Supplier Management"
      subtitle="Supplier master records, contracts, and delivery/quality performance scoring."
      kpis={[
        { label: 'Total Suppliers', value: SUPPLIERS.length },
        { label: 'Active', value: SUPPLIERS.filter((s) => s.status === 'Active').length },
        { label: 'On Hold', value: SUPPLIERS.filter((s) => s.status === 'On Hold').length, tone: 'warn' },
        { label: 'Avg. Rating', value: `${avgRating} / 5` },
      ]}
      cards={[
        { icon: '🏭', title: 'Supplier Master', desc: 'Contact details, tax registration, item catalog and contract data for every supplier.', meta: `${SUPPLIERS.length} suppliers`, to: '/supplier-management/supplier-master' },
        { icon: '📈', title: 'Supplier Performance', desc: 'On-time delivery, rejection rate, lead time and overall scorecards.', meta: 'Scorecard view', to: '/supplier-management/supplier-performance' },
      ]}
    />
  );
}
