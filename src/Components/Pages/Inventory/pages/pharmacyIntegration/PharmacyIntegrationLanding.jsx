import { SectionLanding } from '../../components/ui';
import { DISPENSING, PRESCRIPTIONS, REORDER_SUGGESTIONS } from '../../data/mockData';
import { daysBetween, TODAY } from '../../utils/format';

export default function PharmacyIntegrationLanding() {
  return (
    <SectionLanding
      title="Pharmacy Integration"
      subtitle="Dispensing records, prescription fulfillment status, and automated reorder suggestions."
      kpis={[
        { label: 'Dispensed Today', value: DISPENSING.filter((d) => daysBetween(d.date, TODAY) === 0).length },
        { label: 'Pending Prescriptions', value: PRESCRIPTIONS.filter((p) => p.status === 'Pending').length, tone: 'warn' },
        { label: 'Reorder Suggestions', value: REORDER_SUGGESTIONS.filter((r) => r.status === 'Pending').length, tone: 'warn' },
      ]}
      cards={[
        { icon: '💊', title: 'Dispensing', desc: 'Item-level record of every dose or unit dispensed to patients across stores.', meta: `${DISPENSING.length} records`, to: '/pharmacy-integration/dispensing' },
        { icon: '📃', title: 'Prescription Fulfillment', desc: 'Prescription-level status tracking from receipt to full fulfillment.', meta: `${PRESCRIPTIONS.length} prescriptions`, to: '/pharmacy-integration/prescription-fulfillment' },
        { icon: '🔁', title: 'Reorder Management', desc: 'Items at or below reorder level, with one-click requisition generation.', meta: `${REORDER_SUGGESTIONS.filter((r) => r.status === 'Pending').length} pending`, to: '/pharmacy-integration/reorder-management' },
      ]}
    />
  );
}
