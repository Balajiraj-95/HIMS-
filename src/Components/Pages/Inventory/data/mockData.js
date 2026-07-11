// =====================================================================
// DUMMY DATA
// ---------------------------------------------------------------------
// Every array below is generated once when the module first loads, then
// reused everywhere (tables, KPI cards, drawers, dashboards). This mirrors
// how the original static prototype built its in-memory "database".
//
// Nothing here calls a real API - swap any of these arrays out for a
// fetch()/react-query call later without touching the screens, since
// every screen only imports the named exports below.
// =====================================================================
import { rand, pick, pad, uid, seedShuffle, addDays, TODAY } from '../utils/format';

/* ===================== REFERENCE DATA ===================== */
export const CATEGORIES = [
  { code: 'CAT-01', name: 'Analgesics & Antipyretics', parent: null, count: 0 },
  { code: 'CAT-02', name: 'Antibiotics', parent: null, count: 0 },
  { code: 'CAT-03', name: 'Antidiabetics', parent: null, count: 0 },
  { code: 'CAT-04', name: 'Cardiovascular', parent: null, count: 0 },
  { code: 'CAT-05', name: 'Gastrointestinal', parent: null, count: 0 },
  { code: 'CAT-06', name: 'Respiratory', parent: null, count: 0 },
  { code: 'CAT-07', name: 'IV Fluids & Electrolytes', parent: null, count: 0 },
  { code: 'CAT-08', name: 'Surgical Consumables', parent: null, count: 0 },
  { code: 'CAT-09', name: 'Controlled Substances', parent: null, count: 0 },
  { code: 'CAT-10', name: 'Vaccines & Biologicals', parent: null, count: 0 },
  { code: 'CAT-02A', name: 'Beta-lactams', parent: 'CAT-02', count: 0 },
  { code: 'CAT-02B', name: 'Fluoroquinolones', parent: 'CAT-02', count: 0 },
  { code: 'CAT-08A', name: 'Sutures & Dressings', parent: 'CAT-08', count: 0 },
  { code: 'CAT-08B', name: 'Disposable Instruments', parent: 'CAT-08', count: 0 },
];

const DRUGS = [
  { name: 'Paracetamol 500mg Tab', generic: 'Paracetamol', cat: 'CAT-01', form: 'Tablet', strength: '500mg', uom: 'Strip of 10' },
  { name: 'Ibuprofen 400mg Tab', generic: 'Ibuprofen', cat: 'CAT-01', form: 'Tablet', strength: '400mg', uom: 'Strip of 10' },
  { name: 'Diclofenac Sodium Inj', generic: 'Diclofenac', cat: 'CAT-01', form: 'Injection', strength: '75mg/3ml', uom: 'Ampoule' },
  { name: 'Amoxicillin 500mg Cap', generic: 'Amoxicillin', cat: 'CAT-02A', form: 'Capsule', strength: '500mg', uom: 'Strip of 10' },
  { name: 'Ceftriaxone Inj', generic: 'Ceftriaxone', cat: 'CAT-02A', form: 'Injection', strength: '1g', uom: 'Vial' },
  { name: 'Azithromycin 250mg Tab', generic: 'Azithromycin', cat: 'CAT-02', form: 'Tablet', strength: '250mg', uom: 'Strip of 6' },
  { name: 'Ciprofloxacin 500mg Tab', generic: 'Ciprofloxacin', cat: 'CAT-02B', form: 'Tablet', strength: '500mg', uom: 'Strip of 10' },
  { name: 'Metformin 500mg Tab', generic: 'Metformin', cat: 'CAT-03', form: 'Tablet', strength: '500mg', uom: 'Strip of 15' },
  { name: 'Insulin Glargine Inj', generic: 'Insulin Glargine', cat: 'CAT-03', form: 'Injection', strength: '100IU/ml', uom: 'Vial 10ml' },
  { name: 'Amlodipine 5mg Tab', generic: 'Amlodipine', cat: 'CAT-04', form: 'Tablet', strength: '5mg', uom: 'Strip of 10' },
  { name: 'Atorvastatin 10mg Tab', generic: 'Atorvastatin', cat: 'CAT-04', form: 'Tablet', strength: '10mg', uom: 'Strip of 10' },
  { name: 'Losartan 50mg Tab', generic: 'Losartan', cat: 'CAT-04', form: 'Tablet', strength: '50mg', uom: 'Strip of 10' },
  { name: 'Omeprazole 20mg Cap', generic: 'Omeprazole', cat: 'CAT-05', form: 'Capsule', strength: '20mg', uom: 'Strip of 10' },
  { name: 'Ondansetron Inj', generic: 'Ondansetron', cat: 'CAT-05', form: 'Injection', strength: '4mg/2ml', uom: 'Ampoule' },
  { name: 'Salbutamol Inhaler', generic: 'Salbutamol', cat: 'CAT-06', form: 'Inhaler', strength: '100mcg', uom: 'Canister' },
  { name: 'Normal Saline 0.9%', generic: 'Sodium Chloride', cat: 'CAT-07', form: 'IV Fluid', strength: '500ml', uom: 'Bottle' },
  { name: 'Ringer Lactate', generic: 'Compound Sodium Lactate', cat: 'CAT-07', form: 'IV Fluid', strength: '500ml', uom: 'Bottle' },
  { name: 'Dextrose 5% IV', generic: 'Dextrose', cat: 'CAT-07', form: 'IV Fluid', strength: '500ml', uom: 'Bottle' },
  { name: 'Surgical Suture Silk 2-0', generic: '—', cat: 'CAT-08A', form: 'Suture', strength: '2-0', uom: 'Box of 12' },
  { name: 'Sterile Gauze Roll', generic: '—', cat: 'CAT-08A', form: 'Dressing', strength: '6in', uom: 'Roll' },
  { name: 'Disposable Syringe 5ml', generic: '—', cat: 'CAT-08B', form: 'Consumable', strength: '5ml', uom: 'Box of 100' },
  { name: 'IV Cannula 20G', generic: '—', cat: 'CAT-08B', form: 'Consumable', strength: '20G', uom: 'Box of 50' },
  { name: 'Morphine Sulphate Inj', generic: 'Morphine', cat: 'CAT-09', form: 'Injection', strength: '10mg/ml', uom: 'Ampoule' },
  { name: 'Fentanyl Inj', generic: 'Fentanyl', cat: 'CAT-09', form: 'Injection', strength: '50mcg/ml', uom: 'Ampoule' },
  { name: 'Tetanus Toxoid Vaccine', generic: 'Tetanus Toxoid', cat: 'CAT-10', form: 'Vaccine', strength: '0.5ml', uom: 'Vial' },
  { name: 'Hepatitis B Vaccine', generic: 'Recombinant HBsAg', cat: 'CAT-10', form: 'Vaccine', strength: '1ml', uom: 'Vial' },
  { name: 'Cefuroxime 250mg Tab', generic: 'Cefuroxime', cat: 'CAT-02A', form: 'Tablet', strength: '250mg', uom: 'Strip of 10' },
  { name: 'Pantoprazole 40mg Inj', generic: 'Pantoprazole', cat: 'CAT-05', form: 'Injection', strength: '40mg', uom: 'Vial' },
  { name: 'Metoprolol 25mg Tab', generic: 'Metoprolol', cat: 'CAT-04', form: 'Tablet', strength: '25mg', uom: 'Strip of 10' },
  { name: 'Furosemide Inj', generic: 'Furosemide', cat: 'CAT-04', form: 'Injection', strength: '20mg/2ml', uom: 'Ampoule' },
];

export const MANUFACTURERS = ['Zenmed Labs', 'Cadicure Pharma', 'Suncrest Biologics', 'Vantara Formulations', 'Indus Therapeutics', 'Meristem Labs', 'Northgate Pharma', 'Kalpavriksha Pharmaceuticals'];

const SUPPLIER_NAMES = ['MedSource Distributors', 'Apex Pharma Supplies', 'Global Health Logistics', 'PrimeCare Pharmaceuticals', 'Meridian Drug Co.', 'Sunrise Medical Supplies', 'Vertex Healthcare Distribution', 'NovaMed Wholesale', 'CareLine Pharma Traders', 'Everwell Supply Chain', 'Beacon Pharma Agencies', 'TrueLine Medical Corp'];

export const STORES = [
  { code: 'STR-01', name: 'Central Warehouse', type: 'Warehouse', location: 'Basement, Block C', incharge: 'R. Nair', status: 'Active' },
  { code: 'STR-02', name: 'Main Pharmacy Store', type: 'Main Pharmacy', location: 'Ground Floor, OPD Block', incharge: 'S. Khanna', status: 'Active' },
  { code: 'STR-03', name: 'Emergency Pharmacy', type: 'Satellite', location: 'Ground Floor, ER Wing', incharge: 'A. Bose', status: 'Active' },
  { code: 'STR-04', name: 'ICU Satellite Store', type: 'Ward Store', location: '3rd Floor, ICU', incharge: 'M. Iyer', status: 'Active' },
  { code: 'STR-05', name: 'OT Store', type: 'OT Store', location: '2nd Floor, Surgical Block', incharge: 'P. Sharma', status: 'Active' },
  { code: 'STR-06', name: 'Oncology Pharmacy', type: 'Satellite', location: '4th Floor, Oncology Ward', incharge: 'D. Verma', status: 'Active' },
  { code: 'STR-07', name: 'Outpatient Pharmacy', type: 'Retail Counter', location: 'Ground Floor, OPD Lobby', incharge: 'K. Reddy', status: 'Active' },
  { code: 'STR-08', name: 'General Ward Store', type: 'Ward Store', location: '1st Floor, Ward A', incharge: 'T. Ghosh', status: 'Inactive' },
];

/* ===================== ITEM MASTER ===================== */
export const ITEMS = DRUGS.map((d, i) => {
  const reorder = rand(50, 300);
  return {
    id: i + 1, code: uid('MED', i + 1), name: d.name, generic: d.generic, category: d.cat,
    form: d.form, strength: d.strength, uom: d.uom,
    manufacturer: pick(MANUFACTURERS),
    hsn: String(rand(300100, 300999)),
    storageCondition: pick(['Room Temperature (15-25°C)', 'Refrigerated (2-8°C)', 'Cool & Dry, Protect from Light']),
    reorderLevel: reorder, reorderQty: reorder * 2, maxLevel: reorder * 4,
    controlled: d.cat === 'CAT-09',
    status: rand(1, 20) === 1 ? 'Discontinued' : 'Active',
    unitCost: rand(8, 1400),
  };
});
CATEGORIES.forEach((c) => {
  c.count = ITEMS.filter((i) => i.category === c.code || CATEGORIES.find((x) => x.code === i.category)?.parent === c.code).length;
});

export const FORMULARY = ITEMS.slice(0, 22).map((it, i) => ({
  id: i + 1, drug: it.name, generic: it.generic, class: CATEGORIES.find((c) => c.code === it.category)?.name || '—',
  status: pick(['Included', 'Included', 'Included', 'Restricted', 'Non-Formulary']),
  approvedBy: pick(['Dr. Anita Rao (P&T Chair)', 'Dr. Suresh Menon', 'Dr. Fatima Sheikh']),
  reviewDate: addDays(TODAY, -rand(10, 300)),
}));

/* ===================== SUPPLIERS ===================== */
export const SUPPLIERS = SUPPLIER_NAMES.map((n, i) => ({
  id: i + 1, code: uid('SUP', i + 1), name: n,
  category: pick(['Pharmaceutical Distributor', 'Surgical Consumables', 'Manufacturer (Direct)', 'Vaccine Distributor']),
  contact: pick(['Rajiv Malhotra', 'Sunita Pillai', 'Arjun Desai', 'Neha Kapoor', 'Vikram Chandra']),
  phone: '+91 9' + rand(100000000, 999999999),
  email: n.toLowerCase().replace(/[^a-z]+/g, '.') + '@supplier.com',
  gst: '29AAB' + rand(1000, 9999) + 'C1Z' + rand(1, 9),
  rating: (rand(32, 50) / 10).toFixed(1),
  onTime: rand(78, 99), rejection: (rand(2, 90) / 10).toFixed(1), leadTime: rand(2, 14),
  status: rand(1, 15) === 1 ? 'On Hold' : 'Active',
  itemsSupplied: rand(4, 18),
}));

/* ===================== STOCK / BATCHES ===================== */
export const BATCHES = [];
let batchSeq = 1;
ITEMS.forEach((item) => {
  const nBatches = rand(1, 3);
  for (let b = 0; b < nBatches; b++) {
    const mfg = addDays(TODAY, -rand(30, 500));
    const shelfDays = item.category === 'CAT-07' ? rand(300, 720) : rand(180, 900);
    const exp = addDays(mfg, shelfDays);
    const received = rand(50, 600);
    const remaining = Math.max(0, received - rand(0, received));
    let status = 'Active';
    if (exp < TODAY) status = 'Expired';
    else if (rand(1, 25) === 1) status = 'Quarantined';
    else if (rand(1, 40) === 1) status = 'Recalled';
    BATCHES.push({
      id: batchSeq, no: uid('B26', batchSeq), itemId: item.id, itemName: item.name, itemCode: item.code,
      mfgDate: mfg, expDate: exp, qtyReceived: received, qtyRemaining: remaining,
      supplier: pick(SUPPLIERS).name, status,
      store: pick(STORES.filter((s) => s.status === 'Active')).name,
    });
    batchSeq++;
  }
});

export const CURRENT_STOCK = BATCHES.filter((b) => b.qtyRemaining > 0).map((b, i) => {
  const item = ITEMS.find((it) => it.id === b.itemId);
  const reserved = rand(0, Math.min(20, b.qtyRemaining));
  return {
    id: i + 1, itemId: item.id, itemName: item.name, itemCode: item.code, category: item.category,
    store: b.store, batchNo: b.no, expiry: b.expDate,
    qtyOnHand: b.qtyRemaining, qtyReserved: reserved, qtyAvailable: b.qtyRemaining - reserved,
    unitCost: item.unitCost, value: b.qtyRemaining * item.unitCost,
  };
});

/* ===================== PROCUREMENT ===================== */
export const PR_STATUSES = ['Draft', 'Pending Approval', 'Approved', 'Rejected', 'Converted to PO'];
export const PURCHASE_REQS = Array.from({ length: 26 }).map((_, i) => {
  const created = addDays(TODAY, -rand(1, 60));
  const nLines = rand(2, 6);
  const lines = Array.from({ length: nLines }).map(() => {
    const it = pick(ITEMS);
    return { item: it.name, code: it.code, qty: rand(50, 400), uom: it.uom };
  });
  return {
    id: i + 1, no: uid('PR-2026', i + 201),
    requestedBy: pick(['S. Khanna', 'A. Bose', 'M. Iyer', 'P. Sharma', 'D. Verma', 'K. Reddy']),
    store: pick(STORES).name, date: created,
    priority: pick(['Normal', 'Normal', 'High', 'Urgent']),
    status: pick(PR_STATUSES),
    lines,
  };
});

export const PO_STATUSES = ['Draft', 'Sent to Supplier', 'Partially Received', 'Received', 'Closed', 'Cancelled'];
export const PURCHASE_ORDERS = Array.from({ length: 24 }).map((_, i) => {
  const supplier = pick(SUPPLIERS);
  const orderDate = addDays(TODAY, -rand(1, 90));
  const nLines = rand(2, 7);
  let total = 0;
  const lines = Array.from({ length: nLines }).map(() => {
    const it = pick(ITEMS); const qty = rand(50, 500); const rate = it.unitCost;
    total += qty * rate;
    return { item: it.name, code: it.code, qty, rate, amount: qty * rate, received: rand(0, 1) ? qty : rand(0, qty) };
  });
  return {
    id: i + 1, no: uid('PO-2026', i + 140), supplier: supplier.name, supplierId: supplier.id,
    orderDate, expectedDelivery: addDays(orderDate, rand(5, 21)),
    total, status: pick(PO_STATUSES), lines,
  };
});

export const GRN_STATUSES = ['Pending QC', 'Accepted', 'Partially Accepted', 'Rejected'];
export const GRNS = Array.from({ length: 20 }).map((_, i) => {
  const po = pick(PURCHASE_ORDERS);
  const received = addDays(po.orderDate, rand(4, 18));
  return {
    id: i + 1, no: uid('GRN-2026', i + 300), poNo: po.no, supplier: po.supplier,
    receivedDate: received, receivedBy: pick(['S. Khanna', 'R. Nair', 'A. Bose']),
    status: pick(GRN_STATUSES),
    lines: po.lines.map((l) => ({ ...l, batchNo: uid('B26', rand(1, batchSeq - 1)), expiry: addDays(TODAY, rand(60, 700)) })),
  };
});

export const PURCHASE_INVOICES = Array.from({ length: 20 }).map((_, i) => {
  const grn = pick(GRNS);
  const amt = rand(15000, 480000);
  return {
    id: i + 1, no: uid('INV', 4400 + i), supplier: grn.supplier, grnRef: grn.no,
    date: addDays(grn.receivedDate, rand(0, 4)), amount: amt,
    dueDate: addDays(grn.receivedDate, 30),
    paymentStatus: pick(['Unpaid', 'Unpaid', 'Partially Paid', 'Paid']),
  };
});

/* ===================== STOCK OPS ===================== */
const LEDGER_TYPES = ['Receipt (GRN)', 'Issue (Dispensing)', 'Transfer Out', 'Transfer In', 'Adjustment', 'Return to Supplier', 'Return from Patient'];
export const STOCK_LEDGER = Array.from({ length: 60 }).map((_, i) => {
  const item = pick(ITEMS); const type = pick(LEDGER_TYPES);
  const qty = rand(5, 300);
  const isIn = type.includes('In') || type.includes('Receipt');
  return {
    id: i + 1, date: addDays(TODAY, -rand(0, 45)), item: item.name, code: item.code,
    store: pick(STORES).name, type, ref: uid(type.includes('Receipt') ? 'GRN-2026' : type.includes('Issue') ? 'DISP' : 'TXN', rand(100, 999)),
    qtyIn: isIn ? qty : 0, qtyOut: isIn ? 0 : qty, balance: rand(20, 900),
  };
}).sort((a, b) => b.date - a.date);

const COUNT_STATUSES = ['Scheduled', 'In Progress', 'Completed', 'Variance Approved'];
export const STOCK_COUNTS = Array.from({ length: 12 }).map((_, i) => {
  const store = pick(STORES);
  const lines = Array.from({ length: rand(4, 9) }).map(() => {
    const it = pick(ITEMS); const system = rand(20, 500); const variance = rand(-15, 15);
    return { item: it.name, code: it.code, systemQty: system, countedQty: system + variance, variance };
  });
  return {
    id: i + 1, no: uid('PSC-2026', i + 40), store: store.name, scheduledDate: addDays(TODAY, rand(-20, 10)),
    countedBy: pick(['S. Khanna', 'A. Bose', 'M. Iyer']), status: pick(COUNT_STATUSES), lines,
  };
});

const MOVEMENT_TYPES = ['Adjustment In', 'Adjustment Out'];
export const STOCK_MOVEMENTS = Array.from({ length: 18 }).map((_, i) => {
  const it = pick(ITEMS);
  return {
    id: i + 1, no: uid('MOV-2026', i + 500), type: pick(MOVEMENT_TYPES), item: it.name, code: it.code,
    store: pick(STORES).name, qty: rand(2, 60),
    reason: pick(['Damaged in storage', 'Miscount correction', 'Breakage', 'System sync correction', 'Cold-chain breach']),
    approvedBy: pick(['R. Nair', 'S. Khanna', 'Dr. Anita Rao']), date: addDays(TODAY, -rand(0, 40)),
  };
});

/* ===================== TRANSFERS ===================== */
export const RETURNS_FROM_PATIENT = Array.from({ length: 14 }).map((_, i) => {
  const it = pick(ITEMS);
  return {
    id: i + 1, no: uid('RFP-2026', i + 60), ref: 'Ward-' + pick(['A', 'B', 'C', 'ICU', 'Onc']) + '/' + rand(100, 999),
    item: it.name, code: it.code, batchNo: uid('B26', rand(1, batchSeq - 1)), qty: rand(1, 20),
    reason: pick(['Discharged before course completion', 'Prescription changed', 'Excess dispensed', 'Patient deceased']),
    condition: pick(['Good', 'Good', 'Damaged']),
    status: pick(['Pending Review', 'Approved - Restocked', 'Approved - Disposed', 'Rejected']),
    date: addDays(TODAY, -rand(0, 30)),
  };
});

export const RETURNS_TO_SUPPLIER = Array.from({ length: 12 }).map((_, i) => {
  const po = pick(PURCHASE_ORDERS); const it = pick(ITEMS);
  return {
    id: i + 1, no: uid('RTS-2026', i + 20), supplier: po.supplier, poRef: po.no,
    item: it.name, code: it.code, batchNo: uid('B26', rand(1, batchSeq - 1)), qty: rand(5, 80),
    reason: pick(['Expired stock', 'Damaged in transit', 'Wrong item supplied', 'Manufacturer recall']),
    status: pick(['Draft', 'Sent to Supplier', 'Credit Note Received']),
    date: addDays(TODAY, -rand(0, 50)),
  };
});

export const QUARANTINE = BATCHES.filter((b) => b.status === 'Quarantined' || b.status === 'Recalled').map((b, i) => ({
  id: i + 1, item: b.itemName, code: b.itemCode, batchNo: b.no, qty: b.qtyRemaining, store: b.store,
  reason: b.status === 'Recalled' ? 'Manufacturer Recall' : pick(['Expiry within 15 days', 'QC Hold', 'Suspected Damage', 'Cold-chain breach']),
  quarantineDate: addDays(TODAY, -rand(0, 20)),
  status: pick(['Under Review', 'Under Review', 'Released', 'Disposed']),
}));

/* ===================== PHARMACY INTEGRATION ===================== */
export const DISPENSING = Array.from({ length: 22 }).map((_, i) => {
  const it = pick(ITEMS);
  return {
    id: i + 1, no: uid('DISP-2026', i + 900), patientRef: pick(['IPD-', 'OPD-']) + rand(10000, 99999),
    item: it.name, code: it.code, batchNo: uid('B26', rand(1, batchSeq - 1)), qty: rand(1, 30),
    dispensedBy: pick(['K. Reddy', 'S. Khanna', 'A. Bose']), store: pick(STORES).name,
    date: addDays(TODAY, -rand(0, 15)),
  };
});

export const PRESCRIPTIONS = Array.from({ length: 16 }).map((_, i) => {
  const nItems = rand(1, 4);
  return {
    id: i + 1, no: uid('RX-2026', i + 700), patient: 'Patient #' + rand(1000, 9999),
    prescriber: pick(['Dr. Anita Rao', 'Dr. Suresh Menon', 'Dr. Fatima Sheikh', 'Dr. Karan Vohra']),
    date: addDays(TODAY, -rand(0, 10)), items: nItems,
    status: pick(['Pending', 'Partially Fulfilled', 'Fulfilled', 'Fulfilled', 'Cancelled']),
  };
});

export const REORDER_SUGGESTIONS = ITEMS.filter((it) => it.status === 'Active').map((it, i) => {
  const stockRows = CURRENT_STOCK.filter((s) => s.itemId === it.id);
  const current = stockRows.reduce((a, s) => a + s.qtyOnHand, 0);
  return {
    id: i + 1, item: it.name, code: it.code, store: pick(STORES.filter((s) => s.status === 'Active')).name,
    current, reorderLevel: it.reorderLevel, reorderQty: it.reorderQty,
    status: current < it.reorderLevel ? 'Pending' : 'OK',
  };
}).filter((r) => r.status === 'Pending' || rand(1, 4) === 1);

export { seedShuffle };
