import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../Authentication/Login";
import Dashboard from "../Pages/Dashboard/Dashboard";
import { APP_ROUTES } from "./PageRoutes";
import Orders from "../Pages/Orders/Orders";
import PharmacyOrders from "../Pages/PharmacyOrders/Index";
import Patients from "../Pages/Patients/Index";
import PatientDetails from "../Pages/Patients/PatientDetails";
import Billing from "../Pages/Billing/Index";
import Doctors from "../Pages/Users/Index";
import Appointments from "../Pages/Appointments/Index";
import ChangePassword from "../Pages/Settings/ChangePassword";
import Adtf from "../Pages/ADTF/Index";
import OtManagement from "../Pages/OtManagement/Index";
import ServiceMaster from "../Pages/ServiceMaster/Index";
import DashBoardNew from "../Pages/DashboardNew/Index";
import DiagnosisOrders from "../Pages/DiagnosisOrders/Index";
import WardManagement from "../Pages/BedManagement/Index";
import Nursing from "../Pages/Nursing/Index";
import Inventory from "../Pages/Inventory/Index";
import Emergency from "../Pages/Emergency/Index";
import OPD from "../Pages/OutPatients/Index";
import IPD from "../Pages/InPatients/Index";
import NurseProfile from "../Pages/Nursing/NurseProfile";
import EMRPatients from "../Pages/EMR/EMRPatients";
import EMRDetails from "../Pages/EMR/EMRDetails";
import Radiology from "../Pages/Radiology/Index";
import Analytics from "../Pages/Reports&Analytics/Index";
import IPDetails from "../Pages/InPatients/IPDetails";
import Payments from "../Pages/Billing/Payments";
import PatientCareProfile from "../Pages/Nursing/PatientCareProfile";
import Users from "../Pages/Users/Index";
import Insurance from "../Pages/Insurance/Index";
import ICMaster from "../Pages/Insurance/ICMaster";
import TPAMaster from "../Pages/Insurance/TPAMaster";
import IPMaster from "../Pages/Insurance/IPMaster";
import ItemMaster from "../Pages/Inventory/pages/itemManagement/ItemMaster";
import ItemCategories from "../Pages/Inventory/pages/itemManagement/ItemCategories";
import Formulary from "../Pages/Inventory/pages/itemManagement/Formulary";
import StoreList from "../Pages/Inventory/pages/storeManagement/StoreList";
import LocationHierarchy from "../Pages/Inventory/pages/storeManagement/LocationHierarchy";
import StorageBins from "../Pages/Inventory/pages/storeManagement/StorageBins";
import PurchaseRequisition from "../Pages/Inventory/pages/procurement/PurchaseRequisition";
import PurchaseOrders from "../Pages/Inventory/pages/procurement/PurchaseOrders";
import GRN from "../Pages/Inventory/pages/procurement/GRN";
import PurchaseInvoice from "../Pages/Inventory/pages/procurement/PurchaseInvoice";
import SupplierMaster from "../Pages/Inventory/pages/supplierManagement/SupplierMaster";
import SupplierPerformance from "../Pages/Inventory/pages/supplierManagement/SupplierPerformance";
import CurrentStock from "../Pages/Inventory/pages/inventory/CurrentStock";
import BatchManagement from "../Pages/Inventory/pages/inventory/BatchManagement";
import ExpiryTracking from "../Pages/Inventory/pages/inventory/ExpiryTracking";
import StockLedger from "../Pages/Inventory/pages/inventory/StockLedger";
import PhysicalStockCount from "../Pages/Inventory/pages/stockAdjustment/PhysicalStockCount";
import StockMovement from "../Pages/Inventory/pages/stockAdjustment/StockMovement";
import ReturnFromPatient from "../Pages/Inventory/pages/transfers/ReturnFromPatient";
import ReturnToSupplier from "../Pages/Inventory/pages/transfers/ReturnToSupplier";
import Quarantine from "../Pages/Inventory/pages/transfers/Quarantine";
import Dispensing from "../Pages/Inventory/pages/pharmacyIntegration/Dispensing";
import PrescriptionFulfillment from "../Pages/Inventory/pages/pharmacyIntegration/PrescriptionFulfillment";
import ReorderManagement from "../Pages/Inventory/pages/pharmacyIntegration/ReorderManagement";
import Reports from "../Pages/Inventory/pages/reports/Reports";

function PageRouting() {
  return (
    <Router basename="/HIMS-/">
      <Routes>
        <Route path={APP_ROUTES.LOGIN} element={<Login />} />
        <Route path={APP_ROUTES.DASHBOARD} element={<Dashboard />} />
        <Route path={APP_ROUTES.DASHBOARDNEW} element={<DashBoardNew />} />
        <Route path={APP_ROUTES.PATIENTS} element={<Patients />} />
        <Route path={APP_ROUTES.APPOINTMENTS} element={<Appointments />} />
        <Route path={APP_ROUTES.OPD} element={<OPD />} />
        <Route path={APP_ROUTES.IPD} element={<IPD />} />
        <Route path={APP_ROUTES.IPDETAILS} element={<IPDetails />} />
        <Route path={APP_ROUTES.PATIENTDETAILS} element={<PatientDetails />} />
        <Route path={APP_ROUTES.PHARMACYORDERS} element={<PharmacyOrders />} />
        <Route
          path={APP_ROUTES.DIAGNOSTICORDERS}
          element={<DiagnosisOrders />}
        />
        <Route path={APP_ROUTES.ADTF} element={<Adtf />} />
        <Route path={APP_ROUTES.OTMANAGEMENT} element={<OtManagement />} />
        <Route path={APP_ROUTES.BETMANAGEMENT} element={<WardManagement />} />
        <Route path={APP_ROUTES.NURSING} element={<Nursing />} />
        <Route path={APP_ROUTES.NURSEPROFILE} element={<NurseProfile />} />
        <Route
          path={APP_ROUTES.PATIENTCAREPROFILE}
          element={<PatientCareProfile />}
        />
        <Route path={APP_ROUTES.INVENTORY} element={<Inventory />} />
        <Route path={APP_ROUTES.INSURANCE} element={<Insurance />} />
        <Route path={APP_ROUTES.EMRPATIENTS} element={<EMRPatients />} />
        <Route path={APP_ROUTES.EMRDETAILS} element={<EMRDetails />} />
        <Route path={APP_ROUTES.SERVICEMASTER} element={<ServiceMaster />} />
        <Route path={APP_ROUTES.RADIOLOGY} element={<Radiology />} />
        <Route path={APP_ROUTES.ANALYTICS} element={<Analytics />} />
        <Route path={APP_ROUTES.BILLING} element={<Billing />} />
        <Route path={APP_ROUTES.USERS} element={<Users />} />
        <Route path={APP_ROUTES.ORDERS} element={<Orders />} />
        <Route path={APP_ROUTES.CHANGEPASSWORD} element={<ChangePassword />} />
        <Route path={APP_ROUTES.EMERGENCY} element={<Emergency />} />
        <Route path={APP_ROUTES.PAYMENTS} element={<Payments />} />
        <Route path={APP_ROUTES.PAYMENTS} element={<Payments />} />
        <Route path={APP_ROUTES.ICMASTER} element={<ICMaster />} />
        <Route path={APP_ROUTES.TPAMASTER} element={<TPAMaster />} />
        <Route path={APP_ROUTES.IPMASTER} element={<IPMaster />} />
        <Route path={APP_ROUTES.ITEMMASTER} element={<ItemMaster />} />
        <Route path={APP_ROUTES.ITEMCATEGORIES} element={<ItemCategories />} />
        <Route path={APP_ROUTES.FORMULARY} element={<Formulary />} />
        <Route path={APP_ROUTES.STORE_LIST} element={<StoreList />} />
        <Route path={APP_ROUTES.LOCATION_HIERARCHY} element={<LocationHierarchy />} />
        <Route path={APP_ROUTES.STORAGE_BIN} element={<StorageBins />} />
        <Route path={APP_ROUTES.PURCHASE_REQUISITION} element={<PurchaseRequisition />} />
        <Route path={APP_ROUTES.PURCHASE_ORDERS} element={<PurchaseOrders />} />
        <Route path={APP_ROUTES.GRN} element={<GRN />} />
        <Route path={APP_ROUTES.PURCHASE_INVOICE} element={<PurchaseInvoice />} />
        <Route path={APP_ROUTES.SUPPLIER_MASTER} element={<SupplierMaster />} />
        <Route path={APP_ROUTES.SUPPLIER_PERFORMANCE} element={<SupplierPerformance />} />
        <Route path={APP_ROUTES.CURRENT_STOCK} element={<CurrentStock />} />
        <Route path={APP_ROUTES.BATCH_MANAGEMENT} element={<BatchManagement />} />
        <Route path={APP_ROUTES.EXPIRY_TRACKING} element={<ExpiryTracking />} />
        <Route path={APP_ROUTES.STOCK_LEDGER} element={<StockLedger />} />
        <Route path={APP_ROUTES.PHYSICAL_STOCK_COUNT} element={<PhysicalStockCount />} />
        <Route path={APP_ROUTES.STOCK_MOVEMENT} element={<StockMovement />} />
        <Route path={APP_ROUTES.RETURN_FROM_PATIENT} element={<ReturnFromPatient />} />
        <Route path={APP_ROUTES.RETURN_TO_SUPPLIER} element={<ReturnToSupplier />} />
        <Route path={APP_ROUTES.QUARANTINE} element={<Quarantine />} />
        <Route path={APP_ROUTES.DISPENSING} element={<Dispensing />} />
        <Route path={APP_ROUTES.PRESCRIPTION_FULFILLMENT} element={<PrescriptionFulfillment />} />
        <Route path={APP_ROUTES.REORDER_MANAGEMENT} element={<ReorderManagement />} />
        <Route path={APP_ROUTES.INVENTORY_REPORTS} element={<Reports />} />
      </Routes>
    </Router>
  );
}

export default PageRouting;
