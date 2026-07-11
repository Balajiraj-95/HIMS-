import { SectionLanding } from '../../components/ui';
import { PURCHASE_REQS, PURCHASE_ORDERS, GRNS, PURCHASE_INVOICES } from '../../data/mockData';

export default function ProcurementLanding() {
  return (
    <SectionLanding
      title="Procurement"
      subtitle="End-to-end purchase workflow — from requisition through to supplier invoicing."
      kpis={[
        { label: 'Open Requisitions', value: PURCHASE_REQS.filter((p) => p.status === 'Pending Approval').length, tone: 'warn' },
        { label: 'Active POs', value: PURCHASE_ORDERS.filter((p) => ['Sent to Supplier', 'Partially Received'].includes(p.status)).length },
        { label: 'GRNs Pending QC', value: GRNS.filter((g) => g.status === 'Pending QC').length, tone: 'warn' },
        { label: 'Unpaid Invoices', value: PURCHASE_INVOICES.filter((i) => i.paymentStatus === 'Unpaid').length, tone: 'down' },
      ]}
      cards={[
        { icon: '📝', title: 'Purchase Requisition', desc: 'Internal requests raised by stores, routed for approval before ordering.', meta: `${PURCHASE_REQS.length} requisitions`, to: '/procurement/purchase-requisition' },
        { icon: '📄', title: 'Purchase Orders', desc: 'Confirmed orders issued to suppliers with delivery tracking.', meta: `${PURCHASE_ORDERS.length} orders`, to: '/procurement/purchase-orders' },
        { icon: '📥', title: 'Goods Receipt Note (GRN)', desc: 'Record physical receipt of goods against purchase orders, capturing batch & expiry.', meta: `${GRNS.length} GRNs`, to: '/procurement/grn' },
        { icon: '🧾', title: 'Purchase Invoice', desc: 'Supplier invoices matched against GRNs, with payment status tracking.', meta: `${PURCHASE_INVOICES.length} invoices`, to: '/procurement/purchase-invoice' },
      ]}
    />
  );
}
