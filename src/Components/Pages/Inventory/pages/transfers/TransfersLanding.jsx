import { SectionLanding } from '../../components/ui';
import { RETURNS_FROM_PATIENT, RETURNS_TO_SUPPLIER, QUARANTINE } from '../../data/mockData';

export default function TransfersLanding() {
  return (
    <SectionLanding
      title="Transfers"
      subtitle="Patient returns, supplier returns, and quarantined stock awaiting disposition."
      kpis={[
        { label: 'Pending Patient Returns', value: RETURNS_FROM_PATIENT.filter((r) => r.status === 'Pending Review').length, tone: 'warn' },
        { label: 'Open Supplier Returns', value: RETURNS_TO_SUPPLIER.filter((r) => r.status !== 'Credit Note Received').length, tone: 'warn' },
        { label: 'In Quarantine', value: QUARANTINE.filter((q) => q.status === 'Under Review').length, tone: 'warn' },
      ]}
      cards={[
        { icon: '↩', title: 'Return From Patient', desc: 'Stock returned by wards or discharged patients, pending restock or disposal decision.', meta: `${RETURNS_FROM_PATIENT.length} returns`, to: '/transfers/return-from-patient' },
        { icon: '↪', title: 'Return To Supplier', desc: 'Expired, damaged, or recalled stock returned to suppliers for credit.', meta: `${RETURNS_TO_SUPPLIER.length} returns`, to: '/transfers/return-to-supplier' },
        { icon: '🚧', title: 'Quarantine', desc: 'Stock held out of circulation pending quality, recall or expiry review.', meta: `${QUARANTINE.length} items`, to: '/transfers/quarantine' },
      ]}
    />
  );
}
